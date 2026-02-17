import { searchNews } from '../lib/naver.js';
import { filterByDate } from '../lib/dateFilter.js';

function parseQuery(q, filter) {
  let query = String(q || '').trim();
  let f = filter || 'all';
  if (query === '오늘' || query.toLowerCase() === 'today') {
    query = '주요 뉴스';
    f = 'today';
  } else if (query === '이번 주' || query === '이번주' || query.toLowerCase() === 'this week') {
    query = '뉴스';
    f = 'week';
  } else if (query === '한달' || query === '한 달' || query.toLowerCase() === 'month') {
    query = '뉴스';
    f = 'month';
  }
  return { query, filter: f };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { query, filter } = parseQuery(req.query.q, req.query.filter);
    if (!query) {
      return res.status(400).json({ error: '검색어(q)를 입력해 주세요.' });
    }
    const display = Math.min(100, Math.max(5, parseInt(req.query.display, 10) || 30));
    const rawItems = await searchNews(query, { display, sort: 'date' });
    const news = filterByDate(rawItems, filter);
    res.json({ news, total: news.length });
  } catch (err) {
    console.error('News search error:', err);
    res.status(500).json({ error: err.message || '검색 중 오류가 발생했습니다.' });
  }
}
