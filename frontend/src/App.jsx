import { useState } from 'react';
import SearchForm from './components/SearchForm.jsx';
import NewsSummary from './components/NewsSummary.jsx';
import StatusIndicator from './components/StatusIndicator.jsx';
import { fetchNewsSearch, fetchNewsAnalyze } from './api/client.js';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('idle');
  const [count, setCount] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async (query, period = 'today', display = 30) => {
    setData(null);
    setError(null);
    setCount(null);

    try {
      // 1단계: 뉴스 검색
      setStatus('searching');
      const filter = period === 'today' ? 'today' : period === 'week' ? 'week' : period === 'month' ? 'month' : 'all';
      const { news, total } = await fetchNewsSearch(query, filter, display);
      setCount(total);
      setStatus('searchDone');

      // 검색 결과 즉시 표시
      setData({ news, analysis: null });

      if (news.length === 0) {
        setData((prev) => ({
          ...prev,
          analysis: {
            summary: '해당 조건에 맞는 뉴스가 없습니다.',
            keywords: [],
            sentiment: { overall: '중립', context: '' },
            category: '기타',
            trendInsights: '',
          },
        }));
        setStatus('complete');
        return;
      }

      // 2단계: AI 분석 (검색 결과는 이미 표시됨)
      setStatus('analyzing');
      const analysis = await fetchNewsAnalyze(news);
      setData((prev) => ({ ...prev, analysis }));
      setStatus('complete');
    } catch (err) {
      setError(err.message || '오류가 발생했습니다.');
      setStatus('error');
    }
  };

  const isLoading = status === 'searching' || status === 'analyzing';

  return (
    <div className="app">
      <header>
        <h1>실시간 뉴스 요약</h1>
        <p>키워드를 입력하고 기간(오늘/이번 주/한달)을 선택한 후 검색하세요</p>
      </header>
      <SearchForm onSubmit={handleSearch} isLoading={isLoading} />
      <StatusIndicator status={status} count={count} error={error} />
      {data && <NewsSummary data={data} isAnalyzing={status === 'analyzing'} />}
    </div>
  );
}

export default App;
