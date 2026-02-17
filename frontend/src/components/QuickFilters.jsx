export default function QuickFilters({ period, onPeriodChange, disabled }) {
  const options = [
    { id: 'today', label: '오늘' },
    { id: 'week', label: '이번 주' },
    { id: 'month', label: '한달' },
  ];

  return (
    <div className="quick-filters">
      <span className="quick-filters-label">기간:</span>
      {options.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={period === id ? 'active' : ''}
          onClick={() => onPeriodChange(id)}
          disabled={disabled}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
