import assert from 'node:assert/strict';
import test from 'node:test';
import {
  NOTICE_LIMIT,
  createNoticeTimers,
  enqueue,
  nextNoticeId,
  remove,
} from '../src/lib/notice/queue.ts';

function record(title, overrides = {}) {
  return {
    id: nextNoticeId(),
    title,
    tone: 'info',
    duration: 3000,
    ...overrides,
  };
}

function fill(count) {
  let state = { active: [], pending: [] };
  const records = [];
  for (let index = 0; index < count; index += 1) {
    const item = record(`提示 ${index}`);
    records.push(item);
    state = enqueue(state, item);
  }
  return { state, records };
}

test('最多 3 条，超出进入等待队列', () => {
  const { state } = fill(NOTICE_LIMIT + 2);
  assert.equal(state.active.length, NOTICE_LIMIT);
  assert.equal(state.pending.length, 2);
});

test('移除一条后按顺序补齐等待队列', () => {
  const { state, records } = fill(NOTICE_LIMIT + 1);
  const next = remove(state, records[0].id);
  assert.equal(next.active.length, NOTICE_LIMIT);
  assert.equal(next.pending.length, 0);
  assert.equal(next.active.at(-1).id, records[NOTICE_LIMIT].id);
});

test('内容完全重复时不重复入队', () => {
  const item = record('已保存');
  const once = enqueue({ active: [], pending: [] }, item);
  const twice = enqueue(once, record('已保存'));
  assert.equal(twice, once);
  assert.equal(twice.active.length, 1);
});

test('移除不存在的 id 不改变队列', () => {
  const { state } = fill(1);
  const next = remove(state, 'missing');
  assert.deepEqual(next.active, state.active);
  assert.deepEqual(next.pending, state.pending);
});

test('计时器到期只触发一次，重复 sync 不重复计时', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const expired = [];
  const timers = createNoticeTimers((id) => expired.push(id));
  const item = record('已保存');

  timers.sync([item]);
  timers.sync([item]);
  t.mock.timers.tick(3000);

  assert.deepEqual(expired, [item.id]);
});

test('提示提前移除后计时器被清掉', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const expired = [];
  const timers = createNoticeTimers((id) => expired.push(id));
  const item = record('已保存');

  timers.sync([item]);
  timers.sync([]);
  t.mock.timers.tick(3000);

  assert.deepEqual(expired, []);
});
