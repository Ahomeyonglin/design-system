import { useEffect } from 'react';

let lockCount = 0;
let previousOverflow = '';

/**
 * 模态浮层打开时锁定页面滚动；关闭或卸载时还原。
 * 用引用计数而不是各自记 `previous`：两个浮层同时打开时，
 * 先关闭的那个会把 `overflow` 还原成 `hidden`（它打开时看到的值），
 * 后关闭的再还原一次就会让页面永久无法滚动。
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) {
      return;
    }

    if (lockCount === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    lockCount += 1;

    return () => {
      lockCount -= 1;
      if (lockCount === 0) {
        document.body.style.overflow = previousOverflow;
      }
    };
  }, [active]);
}
