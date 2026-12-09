import assert from 'node:assert/strict';
import test from 'node:test';
import { buildPageItems } from '../src/lib/pagination/build-page-items.ts';

function shape(items) {
  return items.map((item) => (item.type === 'page' ? item.page : '…')).join(' ');
}

test('总页数不超过 5 时全部展示', () => {
  assert.equal(shape(buildPageItems(1, 1)), '1');
  assert.equal(shape(buildPageItems(3, 5)), '1 2 3 4 5');
});

test('当前页在中部时保留首页、末页与相邻页', () => {
  assert.equal(shape(buildPageItems(50, 100)), '1 … 49 50 51 … 100');
});

test('当前页靠近开头时补齐前三页', () => {
  assert.equal(shape(buildPageItems(1, 100)), '1 2 3 … 100');
  assert.equal(shape(buildPageItems(2, 100)), '1 2 3 … 100');
});

test('当前页靠近末尾时补齐末三页', () => {
  assert.equal(shape(buildPageItems(99, 100)), '1 … 98 99 100');
  assert.equal(shape(buildPageItems(100, 100)), '1 … 98 99 100');
});

test('越界页码收敛到合法范围', () => {
  assert.equal(shape(buildPageItems(0, 3)), '1 2 3');
  assert.equal(shape(buildPageItems(99, 3)), '1 2 3');
});
