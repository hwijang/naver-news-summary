import { useState } from 'react';

export default function NewsSummary({ data, isAnalyzing }) {
  const [showRawJson, setShowRawJson] = useState(false);
  if (!data) return null;

  const { news, analysis } = data;
  const { summary, keywords, sentiment, category, trendInsights } = analysis || {};

  const stripHtml = (str) => (str || '').replace(/<[^>]+>/g, '');

  return (
    <div className="news-summary">
      {news?.length > 0 && (
        <section className="naver-api-result">
          <h2>
            Naver API 검색 결과 ({news.length}건)
            <button
              type="button"
              className="toggle-json"
              onClick={() => setShowRawJson((v) => !v)}
            >
              {showRawJson ? '목록 보기' : '원본 JSON'}
            </button>
          </h2>
          {showRawJson ? (
            <pre className="naver-raw-json">{JSON.stringify(news, null, 2)}</pre>
          ) : (
            <ul className="naver-items">
              {news.map((item, i) => (
                <li key={i} className="naver-item">
                  <div className="naver-item-title">
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      {stripHtml(item.title)}
                    </a>
                  </div>
                  {item.originallink && (
                    <div className="naver-item-meta">
                      <span className="label">원문:</span>
                      <a href={item.originallink} target="_blank" rel="noopener noreferrer" className="origin-link">
                        {item.originallink}
                      </a>
                    </div>
                  )}
                  <div className="naver-item-desc">{stripHtml(item.description)}</div>
                  <div className="naver-item-date">{item.pubDate}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="analysis-card">
        <h2>AI 분석 결과</h2>
        {isAnalyzing ? (
          <div className="analysis-loading">AI가 뉴스를 분석하고 있습니다...</div>
        ) : analysis ? (
          <>
          <div className="summary">{summary}</div>
          {keywords?.length > 0 && (
            <div className="keywords">
              {keywords.map((k, i) => (
                <span key={i} className={`tag importance-${k.importance || 'medium'}`}>
                  {k.word}
                </span>
              ))}
            </div>
          )}
          {sentiment && (
            <div className="sentiment">
              <strong>감정:</strong> {sentiment.overall}
              {sentiment.context && <span className="context"> — {sentiment.context}</span>}
            </div>
          )}
          {category && (
            <div className="category">
              <strong>카테고리:</strong> {category}
            </div>
          )}
          {trendInsights && (
            <div className="trend-insights">
              <strong>트렌드 인사이트:</strong>
              <p>{trendInsights}</p>
            </div>
          )}
          </>
        ) : null}
      </section>
    </div>
  );
}
