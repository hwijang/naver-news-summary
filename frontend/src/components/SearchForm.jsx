import { useState } from 'react';
import QuickFilters from './QuickFilters.jsx';

export default function SearchForm({ onSubmit, isLoading }) {
  const [query, setQuery] = useState('');
  const [period, setPeriod] = useState('today');
  const [limit, setLimit] = useState(30);

  const handleSubmit = (e) => {
    e.preventDefault();
    const keyword = query.trim();
    let q;
    if (keyword) {
      q = keyword;
    } else if (period === 'today') {
      q = '오늘';
    } else if (period === 'week') {
      q = '이번 주';
    } else if (period === 'month') {
      q = '한달';
    } else {
      q = '주요 뉴스';
    }
    const display = Math.min(100, Math.max(5, Number(limit) || 30));
    onSubmit(q, period, display);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-row">
        <input
          type="text"
          placeholder="키워드 입력 (예: AI, 주식, 코로나)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className={query.trim() ? 'has-keyword' : ''}
        >
          {isLoading ? '검색 중...' : '검색'}
        </button>
      </div>
      <div className="search-options">
        <QuickFilters period={period} onPeriodChange={setPeriod} disabled={isLoading} />
        <label className="limit-input">
          <span>뉴스 건수 (테스트):</span>
          <input
            type="number"
            min={5}
            max={100}
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            disabled={isLoading}
          />
        </label>
      </div>
    </form>
  );
}
