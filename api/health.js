export default function handler(req, res) {
  const hasNaver = !!(process.env.NAVER_CLIENT_ID || '').trim() && !!(process.env.NAVER_CLIENT_SECRET || '').trim();
  const hasOpenAI = !!(process.env.OPENAI_API_KEY || '').trim();
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json({
    status: 'ok',
    env: { naverConfigured: hasNaver, openaiConfigured: hasOpenAI },
  });
}
