/**
 * 断点只在 styles/layout.css 声明一次，JS 通过 CSS 变量读取，避免源码里出现第二份字面量。
 */
export function mobileQuery(): string {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue('--docs-breakpoint-mobile')
    .trim();
  return value ? `(width < ${value})` : '';
}

export function isMobileViewport(): boolean {
  const query = mobileQuery();
  return query !== '' && window.matchMedia(query).matches;
}
