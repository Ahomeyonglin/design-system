import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildMonthGrid,
  formatISODate,
  formatMonthLabel,
  formatTime,
  inRange,
  isWithinBounds,
  normalizeRange,
  parseISODate,
  parseTime,
  shiftMonth,
} from '../src/lib/date/date.ts';

test('解析合法日期串并保留本地日历日', () => {
  const parsed = parseISODate('2026-12-09');
  assert.ok(parsed);
  assert.equal(formatISODate(parsed), '2026-12-09');
});

test('空值、非法串与溢出日期一律按未选择处理', () => {
  assert.equal(parseISODate(null), null);
  assert.equal(parseISODate(''), null);
  assert.equal(parseISODate('2026/12/09'), null);
  assert.equal(parseISODate('2026-02-31'), null);
  assert.equal(parseISODate('2026-13-01'), null);
});

test('闰年 2 月与月末边界正确', () => {
  assert.equal(formatISODate(shiftMonth(new Date(2028, 1, 29), 1)), '2028-03-29');
  assert.equal(formatISODate(shiftMonth(new Date(2027, 0, 31), 1)), '2027-02-28');
  assert.equal(formatMonthLabel(new Date(2026, 11, 1)), '2026-12');
});

test('月份网格固定 42 格且以周一开头', () => {
  const grid = buildMonthGrid(new Date(2026, 11, 1));
  assert.equal(grid.length, 42);
  assert.equal(grid[0].getDay(), 1);
  assert.equal(formatISODate(grid[0]), '2026-11-30');
  assert.equal(formatISODate(grid[41]), '2027-01-10');
});

test('时间串只接受 00:00 到 23:59', () => {
  assert.deepEqual(parseTime('09:05'), { hours: 9, minutes: 5 });
  assert.deepEqual(parseTime('23:59'), { hours: 23, minutes: 59 });
  assert.equal(parseTime('24:00'), null);
  assert.equal(parseTime('9:05'), null);
  assert.equal(parseTime(null), null);
  assert.equal(formatTime(7, 3), '07:03');
});

test('区间判断包含端点，颠倒端点自动交换', () => {
  const start = new Date(2026, 11, 1);
  const end = new Date(2026, 11, 5);
  assert.equal(inRange(new Date(2026, 11, 1), start, end), true);
  assert.equal(inRange(new Date(2026, 11, 5), start, end), true);
  assert.equal(inRange(new Date(2026, 11, 6), start, end), false);
  assert.equal(inRange(new Date(2026, 11, 3), start, null), false);

  const swapped = normalizeRange(new Date(2026, 11, 9), new Date(2026, 11, 2));
  assert.equal(formatISODate(swapped.start), '2026-12-02');
  assert.equal(formatISODate(swapped.end), '2026-12-09');
});

test('上下限之外不可选', () => {
  const min = new Date(2026, 11, 10);
  const max = new Date(2026, 11, 20);
  assert.equal(isWithinBounds(new Date(2026, 11, 10), min, max), true);
  assert.equal(isWithinBounds(new Date(2026, 11, 9), min, max), false);
  assert.equal(isWithinBounds(new Date(2026, 11, 21), min, max), false);
  assert.equal(isWithinBounds(new Date(2026, 11, 1), null, null), true);
});
