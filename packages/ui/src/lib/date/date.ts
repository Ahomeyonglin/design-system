import { addDays, addMonths, format, isValid, parse, startOfMonth, startOfWeek } from 'date-fns';

const DATE_PATTERN = 'yyyy-MM-dd';
const MONTH_PATTERN = 'yyyy-MM';

/**
 * 日期纯函数：全部按本地时区计算，不做时区转换。
 * 组件不得自行解析日期串，统一经过这里。
 */

export function parseISODate(value: string | null | undefined): Date | null {
  if (!value) {
    return null;
  }
  const parsed = parse(value, DATE_PATTERN, new Date());
  if (!isValid(parsed)) {
    return null;
  }
  return format(parsed, DATE_PATTERN) === value ? parsed : null;
}

export function formatISODate(date: Date): string {
  return format(date, DATE_PATTERN);
}

export function formatMonthLabel(month: Date): string {
  return format(month, MONTH_PATTERN);
}

export function parseTime(value: string | null | undefined): { hours: number; minutes: number } | null {
  if (!value) {
    return null;
  }
  const matched = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  if (!matched) {
    return null;
  }
  return { hours: Number(matched[1]), minutes: Number(matched[2]) };
}

export function formatTime(hours: number, minutes: number): string {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function shiftMonth(month: Date, delta: number): Date {
  return addMonths(month, delta);
}

/** 月份网格固定 6 行 × 7 列，周一为每周首日。 */
export function buildMonthGrid(month: Date): Date[] {
  const first = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  return Array.from({ length: 42 }, (_, index) => addDays(first, index));
}

export function isWithinBounds(day: Date, min: Date | null, max: Date | null): boolean {
  if (min && day < min) {
    return false;
  }
  if (max && day > max) {
    return false;
  }
  return true;
}

export function inRange(day: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) {
    return false;
  }
  return day >= start && day <= end;
}

/** 区间两个端点大小颠倒时交换，保证 start 不晚于 end。 */
export function normalizeRange(
  first: Date,
  second: Date,
): { start: Date; end: Date } {
  return first <= second ? { start: first, end: second } : { start: second, end: first };
}

/** 星期表头：跟随运行环境的区域设置，组件不写文案常量。 */
export function weekdayLabels(): string[] {
  const formatter = new Intl.DateTimeFormat(undefined, { weekday: 'short' });
  const monday = startOfWeek(new Date(), { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, index) => formatter.format(addDays(monday, index)));
}
