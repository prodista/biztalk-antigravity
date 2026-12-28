# STEP 4. 배포 실행 계획

## 1. 사전 확인 결과
- **Git 상태**: `main...origin/main` (최신 커밋 `c821e9d`)
- **배포 설정 파일**: 루트 `vercel.json`, 루트 `requirements.txt` (`-r backend/requirements.txt`) 생성 완료
- **프론트엔드 API 주소**: `frontend/js/app.js`가 `window.location.origin`을 사용하므로 동일 도메인 통합 배포 시 자동 대응
- **Vercel CLI**: 로컬 미설치
- **배포 전 확인된 이슈**: 프로젝트 루트에서 `import backend.main` 실행 시 `ModuleNotFoundError: No module named 'routers'` 발생 (`backend/main.py`에 `sys.path` 보정 필요)

## 2. 작업 단계
1. **`backend/main.py` `sys.path` 보정 및 검증**
   - `backend/main.py` 상단에 `backend/` 경로를 `sys.path`에 추가해 루트 기준 실행(Vercel)과 `backend/` 기준 실행(로컬) 모두에서 정상 import되도록 수정
   - `.venv\Scripts\python.exe -c "import backend.main"` 실행으로 오류 없음 검증
2. **GitHub 원격 저장소 반영 (사용자 확인 후 진행)**
   - 변경된 `backend/main.py`를 커밋 및 `origin main` 푸시 (사용자 직접 실행 또는 승인 후 진행)
3. **Vercel 배포 및 환경 변수 설정**
   - Vercel 프로젝트에 GitHub 저장소(`prodista/biztalk-antigravity`) 연결 또는 Vercel CLI(`npx vercel`)로 배포
   - Vercel Project Settings → Environment Variables에 `UPSTAGE_API_KEY` 등록
4. **배포 URL 동작 검증**
   - 배포된 URL에서 메인 페이지 접속 확인
   - `GET /health` 및 실제 말투 변환(`POST /api/convert`) 동작 확인
5. **문서 최신화**
   - `PRD_업무말투변환기.md`의 `2. 완료 체크리스트`(배포 항목) 및 `8. 단계별 구현 순서` STEP 4 완료 체크 (`[x]`)

## 3. 검증 기준
- `.venv\Scripts\python.exe -c "import backend.main"` 성공
- 배포된 Vercel URL에서 프론트엔드 화면 로드 및 실제 말투 변환(`200 OK`) 정상 작동 확인
