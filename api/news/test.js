import { searchNews } from '../lib/naver.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const items = await searchNews('뉴스', { display: 1 });
    res.json({ ok: true, count: items.length, sample: items[0] || null });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
