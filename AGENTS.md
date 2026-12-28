# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 문서는 **업무 말투 변환기** 프로젝트를 개발할 때 Antigravity 에이전트가 따라야 할 프로젝트 개요와 작업 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **목적**: 사용자가 전달하고 싶은 내용을 편하게 입력하고 수신 대상을 선택하면, AI가 상황에 맞는 적절한 업무 말투로 변환해 주는 웹 서비스 (One Day 프로젝트)
- **수신 대상 (4종)**:
  - `boss`: 상사 / 임원 (격식 있고 공손한 경어체)
  - `colleague`: 타팀 동료 (정중하면서도 협조적인 업무 어조)
  - `client`: 고객 / 외부 (친절하고 신뢰감을 주는 서비스 어조)
  - `team`: 팀 내 동료 (간결하고 실무적인 어조)

### 참고 문서
- 프로그램 개요: [개요서_업무말투변환기.md](./개요서_업무말투변환기.md)
- 제품 요구사항 명세서(PRD): [PRD_업무말투변환기.md](./PRD_업무말투변환기.md)

---

## 2. 현재 상태 및 목표 구조

현재 루트에는 기획 문서(`.md`), 환경 설정(`.env`, `.gitignore`), 에이전트 설정(`.agents/`)만 존재하며, 실제 소스 코드(`backend/`, `frontend/`)와 가상환경(`.venv/`)은 순차적으로 구축할 예정입니다.

### 목표 디렉토리 구조
```text
biztalk_antigravity/
├── .agents/
│   ├── mcp_config.json         # github, context7, playwright MCP 설정
│   └── skills/                 # frontend-design, karpathy-guidelines
├── .venv/                      # Python 가상환경 (Git 제외)
├── backend/
│   ├── main.py                 # FastAPI 앱, CORS, 정적 파일(index.html) 라우팅
│   ├── routers/convert.py      # /api/convert 라우터
│   ├── services/tone_converter.py  # LangChain + solar-pro4 연동 로직
│   ├── prompts/templates.py    # 대상별(boss/colleague/client/team) 프롬프트
│   ├── models/schemas.py       # Pydantic 요청/응답 스키마
│   └── requirements.txt        # 의존성 목록
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── .env                        # UPSTAGE_API_KEY 등 환경 변수 (Git 제외)
├── .gitignore
├── AGENTS.md
├── requirements.txt            # Vercel 배포용 (-r backend/requirements.txt)
├── vercel.json                 # Vercel 배포 설정
├── 개요서_업무말투변환기.md
└── PRD_업무말투변환기.md
```

---

## 3. 기술 스택 및 API 계약

- **프론트엔드**: HTML5 / CSS3 / Vanilla JavaScript (ES6+, 프레임워크 미사용)
- **백엔드**: Python 3.11+, FastAPI, Uvicorn, Pydantic, `python-dotenv`
- **AI 연동**: `langchain`, `langchain-upstage`, Upstage `solar-pro4` 모델
- **배포**: GitHub 연동 및 Vercel 배포 (프론트엔드 + 백엔드)
- **핵심 엔드포인트**:
  - `POST /api/convert`: `{ "text": string, "target_audience": "boss" | "colleague" | "client" | "team" }` → `{ "converted_text": string, "target_audience": string, "original_text": string }`
  - `GET /health`: `{ "status": "ok" }`
  - `GET /docs`: Swagger UI API 문서
  - 정적 페이지(`frontend/index.html`) 라우팅 지원

---

## 4. Antigravity 개발 규칙

### 4-1. PRD 범위 준수 (Scope Control)
1. **필수 기능 우선**: `PRD_업무말투변환기.md`의 완료 체크리스트와 필수 기능(`F-01`~`F-06`) 구현에만 집중합니다.
2. **임의 확장 금지**: 로그인/회원 기능, DB 및 변환 이력 저장, 에러 재시도 로직 등 PRD에서 **제외 기능**으로 분류된 항목은 사용자가 명시적으로 요청하기 전까지 추가하지 않습니다.
3. **명세 기준 개발**: 디렉토리 구조, 엔드포인트 경로, 요청/응답 스키마(`ConvertRequest`, `ConvertResponse`)는 PRD를 기준으로 삼으며, 변경이 필요하면 먼저 이유를 설명하고 확인을 받습니다.

### 4-2. 개발 프로세스 (바이브 코딩 원칙)
1. **조사 먼저, 구현 나중**: `langchain-upstage`, `fastapi` 등 외부 라이브러리·API를 연동하기 전 `context7` MCP 또는 공식 문서를 통해 최신 버전과 사용법(`ChatUpstage`, `model="solar-pro4"`)을 먼저 확인합니다.
2. **버그 분석 먼저, 수정 나중**: 에러 발생 시 코드를 임의로 수정하지 말고 원인을 먼저 분석·설명한 뒤 수정을 진행합니다.
3. **단계별 검증**: 백엔드 구현 시 로컬 서버(`uvicorn main:app --reload`) 및 `/health`, `/docs`, `/api/convert` 동작을 확인하고, 프론트엔드 구현 시 브라우저(필요 시 `playwright` MCP 활용)로 입력·변환·로딩·복사 흐름을 검증합니다.

### 4-3. 코드 및 디자인 품질 (설치된 스킬 적용)
- **Karpathy Guidelines (`.agents/skills/karpathy-guidelines`)**:
  - 구현 전 가정과 모호한 점을 명시적으로 확인합니다.
  - 요청된 문제를 해결하는 가장 단순한 코드를 작성합니다(불필요한 추상화·설정 금지).
  - 수정이 필요한 파일과 라인만 외과적으로 변경하며, 무관한 코드나 문서를 임의로 건드리지 않습니다.
- **Frontend Design (`.agents/skills/frontend-design`)**:
  - 프레임워크 없이 순수 HTML/CSS/JS로 구현합니다.
  - 과도한 장식이나 전형적인 AI 템플릿 스타일을 피하고, 업무 말투 변환기라는 목적에 맞는 명확한 계층 구조·가독성·사용자 중심 문구(예: `변환하기`, `복사하기`)를 사용합니다.

### 4-4. 보안 및 환경 관리
1. **민감 정보 보호**: `.env` 파일(예: `UPSTAGE_API_KEY`)의 내용을 읽거나, 터미널에 출력하거나, 코드에 하드코딩하거나, Git에 커밋하지 않습니다.
2. **`.gitignore` 유지**: `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 등이 Git 추적에서 제외되도록 관리합니다.
3. **가상환경 사용**: Python 패키지는 프로젝트 루트의 `.venv` 가상환경에 설치하고 `backend/requirements.txt`에 버전을 명시합니다.

### 4-5. 소통 원칙
- 모든 설명, 계획, 보고는 **한국어**로 간결하고 명확하게 작성합니다.
- 파괴적이거나 비가역적인 작업, 패키지 설치, 외부 배포 등은 실행 전 사용자에게 목적과 영향 범위를 알리고 확인을 받습니다.

---

### 5. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

---

### 6. Plan 수립한 결과를 @plans/ 폴더에 md 형식으로 저장하기
* 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans/ 폴더 아래에 작성하세요.
* plan을 먼저 작성하고 반드시 확인을 받으세요.