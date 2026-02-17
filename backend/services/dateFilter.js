/**
 * 뉴스 pubDate 문자열을 Date 객체로 파싱
 * @param {string} pubDateStr - 예: "Mon, 26 Sep 2016 07:50:00 +0900"
 */
export function parsePubDate(pubDateStr) {
  return new Date(pubDateStr);
}

/**
 * 오늘 날짜인지 확인 (한국 시간 기준)
 */
export function isToday(date) {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

/**
 * 이번 주(최근 7일) 내인지 확인
 */
export function isWithinThisWeek(date) {
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  return date >= weekAgo && date <= now;
}

/**
 * 한 달(최근 30일) 내인지 확인
 */
export function isWithinThisMonth(date) {
  const now = new Date();
  const monthAgo = new Date(now);
  monthAgo.setDate(monthAgo.getDate() - 30);
  return date >= monthAgo && date <= now;
}

/**
 * 뉴스 목록을 날짜 조건으로 필터링
 * @param {Array} items - 뉴스 아이템 배열
 * @param {'today'|'week'|'month'|'all'} filter - 필터 타입
 */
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
