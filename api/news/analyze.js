import { analyzeNews } from '../lib/openai.js';

async function getBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString() || '{}');
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { news } = await getBody(req);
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
}
