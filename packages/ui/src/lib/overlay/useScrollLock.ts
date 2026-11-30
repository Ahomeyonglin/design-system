import { useEffect } from 'react';

/** 模态浮层打开时锁定页面滚动；关闭或卸载时还原原值。 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) {
      return;
    }

    const { body } = document;
    const previous = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previous;
    };
  }, [active]);
}
