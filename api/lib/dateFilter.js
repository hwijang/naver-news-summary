export function parsePubDate(pubDateStr) {
  return new Date(pubDateStr);
}

export function isToday(date) {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

export function isWithinThisWeek(date) {
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  return date >= weekAgo && date <= now;
}

export function isWithinThisMonth(date) {
  const now = new Date();
  const monthAgo = new Date(now);
  monthAgo.setDate(monthAgo.getDate() - 30);
  return date >= monthAgo && date <= now;
}

export function filterByDate(items, filter) {
  if (!filter || filter === 'all') return items;
  return items.filter((item) => {
    const date = parsePubDate(item.pubDate);
    if (filter === 'today') return isToday(date);
    if (filter === 'week') return isWithinThisWeek(date);
    if (filter === 'month') return isWithinThisMonth(date);
    return true;
  });
}
