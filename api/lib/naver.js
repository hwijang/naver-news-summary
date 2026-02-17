const NAVER_NEWS_URL = 'https://openapi.naver.com/v1/search/news.json';

export async function searchNews(query, options = {}) {
  const { display = 20, start = 1, sort = 'date' } = options;
  const clientId = (process.env.NAVER_CLIENT_ID || '').trim();
  const clientSecret = (process.env.NAVER_CLIENT_SECRET || '').trim();

  if (!clientId || !clientSecret) {
    throw new Error('NAVER_CLIENT_ID, NAVER_CLIENT_SECRET 환경변수를 설정하세요.');
  }

  const params = new URLSearchParams({
    query: String(query),
    display: String(Math.min(display, 100)),
    start: String(start),
    sort: sort === 'sim' ? 'sim' : 'date',
  });

  const url = `${NAVER_NEWS_URL}?${params}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'X-Naver-Client-Id': clientId,
      'X-Naver-Client-Secret': clientSecret,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    let errMsg = `네이버 API 오류 (${response.status})`;
    if (response.status === 403) errMsg += ': API 권한 없음';
    else if (text) errMsg += `: ${text}`;
    throw new Error(errMsg);
  }

  const data = await response.json();
  return data.items || [];
}
