# STEP 1. 환경 준비 실행 계획

## 1. 사전 확인 결과
- **Python 버전**: `Python 3.12.10` (`3.11+` 요구사항 충족)
- **Git 원격 저장소**: `origin` (`https://github.com/prodista/biztalk-antigravity.git`) 연결 확인
- **`.env` 파일**: 루트 경로에 존재 확인 (내용 미열람)
- **`context7` 조회**: `langchain-upstage` (`ChatUpstage`, `model="solar-pro4"`, `UPSTAGE_API_KEY` 사용) 및 FastAPI (Pydantic v2 기반) 연동 방식 확인
- **PyPI 최신 버전 확인**:
  - `fastapi`: `0.169.1`
  - `uvicorn[standard]`: `0.58.0`
  - `langchain`: `1.7.1`
  - `langchain-upstage`: `0.7.7`
  - `python-dotenv`: `1.2.4`
  - `pydantic`: `2.14.4` (2.x 계열)

## 2. 작업 단계
1. **디렉토리 구조 생성**
   - `backend/routers/`, `backend/services/`, `backend/prompts/`, `backend/models/`
   - `frontend/css/`, `frontend/js/`
2. **`.gitignore` 업데이트**
   - `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 포함
3. **가상환경 생성 (`.venv`)**
   - 루트 경로에서 `python -m venv .venv` 실행
4. **패키지 설치 및 `backend/requirements.txt` 작성**
   - `.venv`에 `fastapi==0.169.1`, `uvicorn[standard]==0.58.0`, `langchain==1.7.1`, `langchain-upstage==0.7.7`, `python-dotenv==1.2.5`, `pydantic==2.14.4` 설치 및 `backend/requirements.txt`에 명시
5. **문서 최신화**
   - `PRD_업무말투변환기.md`의 `8. 단계별 구현 순서` 중 STEP 1 완료 체크 (`[x]`)
   - `PRD_업무말투변환기.md`의 `2. 완료 체크리스트` 중 `.env`/`.gitignore` 항목 완료 체크 (`[x]`)

## 3. 검증 기준
- 목표 디렉토리 구조가 모두 생성되었는지 확인
- `.gitignore`에 `.env`, `.venv/`, `__pycache__/` 등이 포함되어 있는지 확인
- `.venv\Scripts\python.exe -m pip list`로 필수 패키지 설치 여부 확인
- `backend/requirements.txt`에 설치된 패키지 버전이 명시되어 있는지 확인
