export type NoticeTone = 'info' | 'success' | 'warning' | 'danger';

/** 调用方传入的提示内容；duration 省略时使用宿主默认时长。 */
export interface NoticeOptions {
  title: string;
  description?: string;
  tone?: NoticeTone;
  duration?: number;
}

/** 入队后的提示：补齐 id、tone 与最终时长。 */
export interface NoticeRecord {
  id: string;
  title: string;
  description?: string;
  tone: NoticeTone;
  duration: number;
}

export interface NoticeState {
  /** 正在显示的提示，最多 NOTICE_LIMIT 条。 */
  active: NoticeRecord[];
  /** 超出上限后等待显示区腾出的提示。 */
  pending: NoticeRecord[];
}

/** 同时最多显示的条数，超出的排队等待。 */
export const NOTICE_LIMIT = 3;

let sequence = 0;

export function nextNoticeId(): string {
  sequence += 1;
  return `notice-${sequence}`;
}

function signature(record: NoticeRecord): string {
  return `${record.tone}|${record.title}|${record.description ?? ''}`;
}

function isDuplicate(state: NoticeState, record: NoticeRecord): boolean {
  return [...state.active, ...state.pending].some(
    (existing) => signature(existing) === signature(record),
  );
}

/** 入队：重复内容直接忽略；显示区已满则进入等待队列。 */
export function enqueue(state: NoticeState, record: NoticeRecord): NoticeState {
  if (isDuplicate(state, record)) {
    return state;
  }
  if (state.active.length >= NOTICE_LIMIT) {
    return { active: state.active, pending: [...state.pending, record] };
  }
  return { active: [...state.active, record], pending: state.pending };
}

/** 移除：显示区腾出位置后，按入队顺序从等待队列补齐。 */
export function remove(state: NoticeState, id: string): NoticeState {
  if (!state.active.some((record) => record.id === id)) {
    return {
      active: state.active,
      pending: state.pending.filter((record) => record.id !== id),
    };
  }

  const active = state.active.filter((record) => record.id !== id);
  const pending = [...state.pending];
  while (active.length < NOTICE_LIMIT && pending.length > 0) {
    const next = pending.shift();
    if (next) {
      active.push(next);
    }
  }

  return { active, pending };
}

export interface NoticeTimers {
  /** 与当前显示列表对齐计时器：已在计时的不重置，已移除的清掉。 */
  sync(records: NoticeRecord[]): void;
  clear(): void;
}

/** 为准入的提示各起一个计时器，重复 sync 不会重复计时。 */
export function createNoticeTimers(onExpire: (id: string) => void): NoticeTimers {
  const timers = new Map<string, ReturnType<typeof setTimeout>>();

  return {
    sync(records) {
      for (const record of records) {
        if (timers.has(record.id)) {
          continue;
        }
        timers.set(
          record.id,
          setTimeout(() => {
            timers.delete(record.id);
            onExpire(record.id);
          }, record.duration),
        );
      }

      for (const [id, timer] of timers) {
        if (records.some((record) => record.id === id)) {
          continue;
        }
        clearTimeout(timer);
        timers.delete(id);
      }
    },
    clear() {
      for (const timer of timers.values()) {
        clearTimeout(timer);
      }
      timers.clear();
    },
  };
}
