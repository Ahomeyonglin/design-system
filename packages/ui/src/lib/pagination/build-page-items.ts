export type PageItem = { type: 'page'; page: number } | { type: 'ellipsis' };

/**
 * 分页页码折叠：总页数不超过 5 时全部展示；
 * 否则保留首页、末页与当前页 ±1，中间缺口折为省略号。
 */
export function buildPageItems(page: number, pageCount: number): PageItem[] {
  const total = Math.max(1, Math.floor(pageCount));
  const current = Math.min(total, Math.max(1, Math.floor(page)));

  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => ({ type: 'page', page: index + 1 }));
  }

  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  if (current <= 3) {
    pages.delete(current - 1);
    pages.add(1);
    pages.add(2);
    pages.add(3);
  }
  if (current >= total - 2) {
    pages.delete(current + 1);
    pages.add(total - 2);
    pages.add(total - 1);
    pages.add(total);
  }

  const sorted = [...pages].filter((value) => value >= 1 && value <= total).sort((a, b) => a - b);
  const items: PageItem[] = [];
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) {
      items.push({ type: 'ellipsis' });
    }
    items.push({ type: 'page', page: value });
  });
  return items;
}
