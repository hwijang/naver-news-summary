const NAVER_NEWS_URL = 'https://openapi.naver.com/v1/search/news.json';

/**
 * 네이버 뉴스 검색 API 호출
 * @param {string} query - 검색어
 * @param {object} options - display, start, sort
 * @returns {Promise<Array>} 뉴스 아이템 배열
 */
export async function searchNews(query, options = {}) {
  const { display = 20, start = 1, sort = 'date' } = options;
  const clientId = (process.env.NAVER_CLIENT_ID || '').trim();
  const clientSecret = (process.env.NAVER_CLIENT_SECRET || '').trim();

  if (!clientId || !clientSecret) {
    throw new Error(
      '네이버 API 키가 설정되지 않았습니다. backend/.env 파일에 NAVER_CLIENT_ID, NAVER_CLIENT_SECRET을 확인하세요.'
    );
  }

  const params = new URLSearchParams({
    query: String(query),
    display: String(Math.min(display, 100)),
    start: String(start),
    sort: sort === 'sim' ? 'sim' : 'date',
  });

  const url = `${NAVER_NEWS_URL}?${params}`;
  let response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
      },
    });
  } catch (err) {
    throw new Error(`네이버 API 연결 실패: ${err.message}. 네트워크 연결을 확인하세요.`);
  }

  if (!response.ok) {
    const text = await response.text();
    let errMsg = `네이버 API 오류 (${response.status})`;
    if (response.status === 403) {
      errMsg += ': API 권한 없음. 네이버 개발자센터에서 검색 API가 활성화되었는지 확인하세요.';
    } else if (text) {
      errMsg += `: ${text}`;
    }
    throw new Error(errMsg);
  }

  const data = await response.json();
  return data.items || [];
}
