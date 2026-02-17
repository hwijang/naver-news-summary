const API_BASE = import.meta.env.DEV ? '' : 'http://localhost:3001';

/**
 * 뉴스 검색 (검색만, 분석 없음)
 * @param {string} query - 검색어
 * @param {string} filter - today | week | month | all
 * @param {number} display - 검색 건수 (5~100)
 */
export async function fetchNewsSearch(query, filter = 'all', display = 30) {
  const params = new URLSearchParams({ q: query });
  if (filter !== 'all') params.set('filter', filter);
  if (display != null) params.set('display', display);
  const res = await fetch(`${API_BASE}/api/news/search?${params}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

/**
 * 뉴스 AI 분석
 */
export async function fetchNewsAnalyze(news) {
  const res = await fetch(`${API_BASE}/api/news/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ news }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}
