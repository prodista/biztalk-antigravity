# STEP 2. 백엔드 구현 계획

## 1. 구현 목표
`PRD_업무말투변환기.md`의 백엔드 완료 체크리스트 및 API 명세에 따라 FastAPI 기반 백엔드 서버와 Upstage `solar-pro4` 말투 변환 로직을 구현합니다.

## 2. 구현 파일 및 순서
1. **`backend/models/schemas.py`**
   - `TargetAudience`: `Literal["boss", "colleague", "client", "team"]`
   - `ConvertRequest(BaseModel)`: `text: str` (공백 제외 1자 이상 검증), `target_audience: TargetAudience`
   - `ConvertResponse(BaseModel)`: `converted_text: str`, `target_audience: TargetAudience`, `original_text: str`
2. **`backend/prompts/templates.py`**
   - 4종 수신 대상(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트 템플릿(`PROMPTS` 딕셔너리) 정의
   - 원문의 핵심 의미와 사실관계를 유지하면서 대상에 맞는 업무 말투로만 변환하도록 지침 명시
3. **`backend/services/tone_converter.py`**
   - `python-dotenv`로 `.env`의 `UPSTAGE_API_KEY` 로드
   - `langchain_upstage.ChatUpstage(model="solar-pro4")` 인스턴스를 사용해 `SystemMessage` + `HumanMessage`로 변환 요청
   - `convert_tone(text: str, target_audience: str) -> str` 함수 구현
4. **`backend/routers/convert.py`**
   - `APIRouter`로 `POST /api/convert` 엔드포인트 구현 (라우터 prefix `/api`)
   - 정상 변환 시 `ConvertResponse` 반환, LLM 호출 오류 시 HTTP 500(`"LLM API 호출 중 오류가 발생했습니다."`) 반환
5. **`backend/main.py`**
   - FastAPI 앱 생성 및 CORS 미들웨어 설정
   - `GET /health` → `{"status": "ok"}` 엔드포인트 구현
   - `/api` 라우터(`convert.router`) 등록
   - 정적 파일(`frontend/`) 및 루트 경로(`GET /` → `frontend/index.html`) 라우팅 설정 (`index.html`이 아직 없을 경우를 대비해 안전하게 처리)
6. **문서 최신화**
   - 구현 및 검증 완료 후 `PRD_업무말투변환기.md`의 `2. 완료 체크리스트`(백엔드 항목) 및 `8. 단계별 구현 순서` STEP 2 완료 체크 (`[x]`)

## 3. 검증 계획
1. `uvicorn main:app --port 8000` 로컬 서버 기동 확인
2. `GET /health` → `200 OK` (`{"status": "ok"}`) 확인
3. `GET /docs` → Swagger UI 응답 확인
4. `POST /api/convert` 정상 요청(200 OK), 잘못된 입력 요청(422) 테스트
5. Python import / 구문 오류 및 예외 처리 확인
