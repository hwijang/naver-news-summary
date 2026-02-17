# Vercel 배포 가이드

## 배포 URL

- **프로덕션:** https://naver-blush.vercel.app

## API 키 설정 (필수)

배포된 서비스가 동작하려면 Vercel 대시보드에서 환경변수를 설정해야 합니다.
**API 키는 코드에 포함되지 않으며, Vercel 환경변수로만 관리됩니다.**

### 설정 방법

1. [Vercel 대시보드](https://vercel.com) 접속
2. 프로젝트 **naver** 선택
3. **Settings** → **Environment Variables**
4. 아래 변수 추가:

| 변수명 | 값 | 설명 |
|--------|-----|------|
| `NAVER_CLIENT_ID` | 네이버 Client ID | [네이버 개발자센터](https://developers.naver.com)에서 발급 |
| `NAVER_CLIENT_SECRET` | 네이버 Client Secret | 네이버 개발자센터에서 발급 |
| `OPENAI_API_KEY` | OpenAI API 키 | [OpenAI](https://platform.openai.com)에서 발급 |

5. **Save** 후 **Redeploy** (Deployments → 최신 배포 → ⋮ → Redeploy)

### 확인

- `https://naver-blush.vercel.app/api/health` 접속
- `naverConfigured: true`, `openaiConfigured: true` 확인
