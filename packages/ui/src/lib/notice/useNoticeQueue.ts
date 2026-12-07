import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  createNoticeTimers,
  enqueue,
  nextNoticeId,
  remove,
  type NoticeOptions,
  type NoticeRecord,
  type NoticeState,
} from './queue.js';

export interface NoticeApi {
  /** 显示一条提示，返回它的 id；内容完全重复时返回空串且不重复显示。 */
  show: (options: NoticeOptions) => string;
  /** 立即移除指定提示。 */
  dismiss: (id: string) => void;
}

export interface NoticeQueue {
  /** 当前可见的提示，最多 3 条。 */
  items: NoticeRecord[];
  api: NoticeApi;
}

const EMPTY: NoticeState = { active: [], pending: [] };

/**
 * 全局提示队列：入队、排队补齐、到期移除与计时器管理。
 * 宿主组件只负责渲染与 aria-live 区域。
 */
export function useNoticeQueue(defaultDuration: number): NoticeQueue {
  const [state, setState] = useState<NoticeState>(EMPTY);

  const dismiss = useCallback((id: string) => {
    setState((current) => remove(current, id));
  }, []);

  const dismissRef = useRef(dismiss);
  dismissRef.current = dismiss;

  const timers = useMemo(
    () => createNoticeTimers((id) => dismissRef.current(id)),
    [],
  );

  const show = useCallback(
    (options: NoticeOptions) => {
      const record: NoticeRecord = {
        id: nextNoticeId(),
        title: options.title,
        description: options.description,
        tone: options.tone ?? 'info',
        duration: options.duration ?? defaultDuration,
      };
      setState((current) => {
        const next = enqueue(current, record);
        return next === current ? current : next;
      });
      return record.id;
    },
    [defaultDuration],
  );

  useEffect(() => {
    timers.sync(state.active);
  }, [state.active, timers]);

  useEffect(() => () => timers.clear(), [timers]);

  const api = useMemo<NoticeApi>(() => ({ show, dismiss }), [show, dismiss]);

  return { items: state.active, api };
}
