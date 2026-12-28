# Swagger UI API 테스트 결과 보고서

- **테스트 일시**: 2026-12-28
- **대상 URL**: `http://localhost:8000/docs` (업무 말투 변환기 API)
- **테스트 도구**: Playwright (`playwright@1.66.1`, Chromium headless)
- **전체 결과**: **PASS (2/2 통과)**

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 요청 내용 | 응답 코드 | 판정 |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | 파라미터 없음 | `200 OK` | PASS |
| 2 | `/api/convert` | `POST` | `{"text": "내일까지 보고서 제출 어려울 것 같음", "target_audience": "boss"}` | `200 OK` | PASS |

---

## 2. Swagger UI 초기 화면

`http://localhost:8000/docs` 접속 시 `POST /api/convert`, `GET /health`, `GET /` 엔드포인트 및 스키마(`ConvertRequest`, `ConvertResponse`, `HTTPValidationError`, `ValidationError`)가 정상 표시됨을 확인했습니다.

![Swagger UI 초기 화면](./01_swagger_ui.png)

---

## 3. `GET /health` 테스트 결과

- **요청 URL**: `http://localhost:8000/health`
- **응답 상태**: `200 OK`
- **응답 본문**:
```json
{
  "status": "ok"
}
```

![GET /health 테스트 결과](./02_health_test.png)

---

## 4. `POST /api/convert` 테스트 결과

- **요청 URL**: `http://localhost:8000/api/convert`
- **요청 본문**:
```json
{
  "text": "내일까지 보고서 제출 어려울 것 같음",
  "target_audience": "boss"
}
```
- **응답 상태**: `200 OK`
- **응답 헤더**: `access-control-allow-origin: *` (CORS 허용 확인)
- **응답 본문**:
```json
{
  "converted_text": "내일까지 보고서 제출이 어려울 것으로 예상되어 말씀드립니다.",
  "target_audience": "boss",
  "original_text": "내일까지 보고서 제출 어려울 것 같음"
}
```

![POST /api/convert 테스트 결과](./03_convert_test.png)
