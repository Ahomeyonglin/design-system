import { useCallback, useState } from 'react';

/**
 * 触发式浮层的受控 / 非受控开关：传入 open 时显隐完全由外部决定，
 * 内部只上报 onOpenChange；未传入时由内部状态管理。
 */
export function useControllableOpen(
  open: boolean | undefined,
  onOpenChange?: (open: boolean) => void,
): readonly [boolean, (next: boolean) => void] {
  const [internal, setInternal] = useState(false);
  const visible = open ?? internal;

  const setVisible = useCallback(
    (next: boolean) => {
      if (open === undefined) {
        setInternal(next);
      }
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  return [visible, setVisible] as const;
}
