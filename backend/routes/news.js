import express from 'express';
import { searchNews } from '../services/naverApi.js';
import { filterByDate } from '../services/dateFilter.js';
import { analyzeNews } from '../services/openaiService.js';

const router = express.Router();

/**
 * GET /api/news/test
 * Naver API 연결 테스트 (간단 검색 1건)
 */
router.get('/test', async (req, res) => {
  try {
    const items = await searchNews('뉴스', { display: 1 });
    res.json({ ok: true, count: items.length, sample: items[0] || null });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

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

/**
 * GET /api/news/search?q=키워드
 * 뉴스 검색만 수행 (분석 없음)
 */
router.get('/search', async (req, res) => {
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
});

/**
 * POST /api/news/analyze
 * 뉴스 목록을 AI로 분석
 */
router.post('/analyze', express.json(), async (req, res) => {
  try {
    const { news } = req.body || {};
    if (!news || !Array.isArray(news) || news.length === 0) {
      return res.json({
        summary: '분석할 뉴스가 없습니다.',
        keywords: [],
        sentiment: { overall: '중립', context: '' },
        category: '기타',
        trendInsights: '',
      });
    }
    const analysis = await analyzeNews(news);
    res.json(analysis);
  } catch (err) {
    console.error('News analyze error:', err);
    res.status(500).json({ error: err.message || '분석 중 오류가 발생했습니다.' });
  }
});

/**
 * GET /api/news?q=키워드 (기존 통합 API - 하위 호환)
 */
router.get('/', async (req, res) => {
  try {
    const { query, filter } = parseQuery(req.query.q, req.query.filter);
    if (!query) {
      return res.status(400).json({ error: '검색어(q)를 입력해 주세요.' });
    }
    const rawItems = await searchNews(query, { display: 30, sort: 'date' });
    const items = filterByDate(rawItems, filter);
    if (items.length === 0) {
      return res.json({
        news: [],
        analysis: {
          summary: '해당 조건에 맞는 뉴스가 없습니다.',
          keywords: [],
          sentiment: { overall: '중립', context: '' },
          category: '기타',
          trendInsights: '',
        },
      });
    }
    const analysis = await analyzeNews(items);
    res.json({ news: items, analysis });
  } catch (err) {
    console.error('News API error:', err);
    res.status(500).json({ error: err.message || '서버 오류가 발생했습니다.' });
  }
});

export default router;
