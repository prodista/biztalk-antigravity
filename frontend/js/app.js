const API_BASE = window.location.protocol.startsWith("http")
  ? window.location.origin
  : "http://localhost:8000";

const targetButtons = document.querySelectorAll(".target-btn");
const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingStatusEl = document.getElementById("loadingStatus");
const copyFeedbackEl = document.getElementById("copyFeedback");

let copyTimerId = null;

targetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    targetButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
  });
});

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  convertBtn.textContent = isLoading ? "변환 중..." : "변환하기";
  loadingStatusEl.hidden = !isLoading;
}

async function convertTone() {
  const text = inputTextEl.value.trim();
  const activeButton = document.querySelector(".target-btn.active");
  const target = activeButton?.dataset.target;

  if (!text || !target) {
    alert("내용을 입력하고 수신 대상을 선택해주세요.");
    return;
  }

  setLoading(true);
  copyFeedbackEl.textContent = "";

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: target }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    outputTextEl.value = data.converted_text ?? "";
  } catch (error) {
    alert("변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const resultText = outputTextEl.value.trim();
  if (!resultText) {
    alert("복사할 변환 결과가 없습니다.");
    return;
  }

  try {
    await navigator.clipboard.writeText(resultText);
    copyFeedbackEl.textContent = "복사되었습니다.";
    if (copyTimerId) {
      clearTimeout(copyTimerId);
    }
    copyTimerId = setTimeout(() => {
      copyFeedbackEl.textContent = "";
    }, 2000);
  } catch (error) {
    alert("클립보드 복사에 실패했습니다. 직접 선택하여 복사해주세요.");
  }
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
