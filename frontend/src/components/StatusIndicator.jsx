const STATUS = {
  idle: { label: '대기 중', icon: '○', className: 'idle' },
  searching: { label: '뉴스 검색 중...', icon: '◐', className: 'searching' },
  searchDone: { label: '검색 완료', icon: '✓', className: 'done' },
  analyzing: { label: 'AI 분석 중...', icon: '◐', className: 'analyzing' },
  complete: { label: '완료', icon: '✓', className: 'complete' },
  error: { label: '오류', icon: '✗', className: 'error' },
};

export default function StatusIndicator({ status, count, error }) {
  const s = STATUS[status] || STATUS.idle;
  const showCount = count != null && count >= 0 && (status === 'searchDone' || status === 'analyzing' || status === 'complete');

  return (
    <div className={`status-indicator ${s.className}`}>
      <span className="status-icon">{s.icon}</span>
      <span className="status-label">{s.label}</span>
      {showCount && <span className="status-count">({count}건)</span>}
      {error && <span className="status-error">{error}</span>}
    </div>
  );
}
