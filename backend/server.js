import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '.env') });

import express from 'express';
import cors from 'cors';
import newsRouter from './routes/news.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/news', newsRouter);

app.get('/health', (req, res) => {
  const hasNaver = !!(process.env.NAVER_CLIENT_ID || '').trim() && !!(process.env.NAVER_CLIENT_SECRET || '').trim();
  const hasOpenAI = !!(process.env.OPENAI_API_KEY || '').trim();
  res.json({
    status: 'ok',
    env: {
      naverConfigured: hasNaver,
      openaiConfigured: hasOpenAI,
    },
  });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`서버 실행: http://localhost:${PORT}`);
  console.log(`  - Health: http://localhost:${PORT}/health`);
  console.log(`  - Naver 테스트: http://localhost:${PORT}/api/news/test`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error('');
    console.error('포트', PORT, '이(가) 이미 사용 중입니다.');
    console.error('');
    console.error('해결 방법:');
    console.error('  1. 기존 백엔드 프로세스를 종료하세요.');
    console.error('  2. 또는 다른 포트 사용: PORT=3002 npm run dev');
    console.error('');
    console.error('Windows에서 포트 사용 프로세스 확인:');
    console.error('  netstat -ano | findstr :' + PORT);
    console.error('  taskkill /PID <PID번호> /F');
    process.exit(1);
  }
  throw err;
});
