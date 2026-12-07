import type { ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import { Icon, type IconName } from '../Icon/Icon.js';
import { useControllableOpen } from '../../lib/overlay/useControllableOpen.js';
import { Popover } from '../Popover/Popover.js';
import './Popconfirm.css';

export type PopconfirmTone = 'danger' | 'warning';

const ICON_BY_TONE: Record<PopconfirmTone, IconName> = {
  danger: 'error',
  warning: 'warning',
};

export type PopconfirmProps = {
  title: ReactNode;
  description?: ReactNode;
  confirmText: string;
  cancelText: string;
  tone?: PopconfirmTone;
  onConfirm?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

/** 二次确认气泡：由 Popover 与 Button 组成，确认后自动关闭。 */
export function Popconfirm({
  title,
  description,
  confirmText,
  cancelText,
  tone = 'danger',
  onConfirm,
  open,
  onOpenChange,
  children,
}: PopconfirmProps) {
  const [visible, setVisible] = useControllableOpen(open, onOpenChange);

  const cancel = () => setVisible(false);
  const confirm = () => {
    onConfirm?.();
    setVisible(false);
  };

  return (
    <Popover
      open={visible}
      onOpenChange={setVisible}
      content={
        <div className="ds-popconfirm" data-tone={tone}>
          <span className="ds-popconfirm__title">
            <Icon name={ICON_BY_TONE[tone]} />
            {title}
          </span>
          {description != null ? (
            <span className="ds-popconfirm__description">{description}</span>
          ) : null}
          <span className="ds-popconfirm__actions">
            <Button variant="secondary" onClick={cancel}>
              {cancelText}
            </Button>
            <Button onClick={confirm}>{confirmText}</Button>
          </span>
        </div>
      }
    >
      {children}
    </Popover>
  );
}
