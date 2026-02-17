# 실시간 뉴스 요약 웹 서비스

네이버 Search API로 뉴스를 검색하고, OpenAI로 요약·분석하는 웹 서비스입니다.

## 기능

- **키워드 검색**: 특정 키워드로 뉴스 검색
- **오늘/이번 주 뉴스**: 빠른 필터 버튼
- **AI 분석**: 요약, 키워드 추출, 감정 분석, 카테고리 분류, 트렌드 인사이트

## 사전 요구사항

- Node.js 18+
- 네이버 개발자센터 API 키 (뉴스 검색)
- OpenAI API 키

## 설치 및 실행

### 1. API 키 설정

`backend/.env` 파일을 생성하고 다음 변수를 설정하세요:

```
NAVER_CLIENT_ID=your_naver_client_id
NAVER_CLIENT_SECRET=your_naver_client_secret
OPENAI_API_KEY=your_openai_api_key
```

`backend/.env.example`을 복사하여 사용할 수 있습니다.

### 2. 백엔드 실행

```bash
cd backend
npm install
npm run dev
```

백엔드가 `http://localhost:3001`에서 실행됩니다.

**포트 3001이 이미 사용 중일 때:**
- PowerShell: `.\scripts\kill-port-3001.ps1` 실행
- 또는 다른 포트 사용: `$env:PORT=3002; npm run dev` (이 경우 frontend vite.config.js의 proxy도 3002로 변경 필요)

### 3. 프론트엔드 실행

새 터미널에서:

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속합니다.

## API

### GET /api/news?q=검색어

| 파라미터 | 설명 |
|---------|------|
| q | 검색어. "오늘", "이번 주" 입력 시 해당 기간 뉴스 |

## 프로젝트 구조

```
naver/
├── backend/          # Express API 서버
├── frontend/         # React + Vite
└── README.md
```

## 문제 해결 (Naver API 접속 안 될 때)

1. **환경변수 확인**
   - `backend/.env` 파일이 `backend` 폴더에 있는지 확인
   - `NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET` 값에 공백/따옴표 없이 입력
   - 예: `NAVER_CLIENT_ID=abc123` (O) / `NAVER_CLIENT_ID="abc123"` (X)

2. **백엔드 실행 위치**
   - 반드시 `cd backend` 후 `npm run dev` 실행
   - 프로젝트 루트에서 실행하면 .env를 찾지 못할 수 있음

3. **Naver 개발자센터 설정**
   - [네이버 개발자센터](https://developers.naver.com/) → 내 애플리케이션
   - 해당 앱의 **API 설정** 탭에서 **검색** (뉴스 검색 포함) 활성화
   - 403 오류 시 대부분 이 설정 누락

4. **연결 테스트**
   - 백엔드 실행 후 브라우저에서 `http://localhost:3001/health` 접속
   - `naverConfigured: true` 확인
   - `http://localhost:3001/api/news/test` 로 Naver API 직접 테스트

## Vercel 배포

- **배포 URL:** https://naver-blush.vercel.app
- API 키는 **Vercel 대시보드 → Settings → Environment Variables**에서 설정
- 상세: [VERCEL_DEPLOY.md](VERCEL_DEPLOY.md)

## 참고

- 네이버 API: 일 25,000회 호출 제한
- OpenAI: 요청당 토큰 사용량 발생
