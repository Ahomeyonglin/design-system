import { useId, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import { ModalSurface } from '../../lib/overlay/ModalSurface.js';
import './Modal.css';

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  closeLabel: string;
  children: ReactNode;
  footer?: ReactNode;
  dismissible?: boolean;
};

/** 阻断式对话框：遮罩 + 居中面板，打开时焦点进入面板，关闭后还原。 */
export function Modal({
  open,
  onClose,
  title,
  closeLabel,
  children,
  footer,
  dismissible = true,
}: ModalProps) {
  const titleId = useId();

  return (
    <ModalSurface
      open={open}
      onClose={onClose}
      dismissible={dismissible}
      labelledBy={titleId}
      scrimClassName="ds-modal__scrim"
      surfaceClassName="ds-modal__surface"
    >
      <>
        <div className="ds-modal__header">
          <h2 className="ds-modal__title" id={titleId}>
            {title}
          </h2>
          <button
            className="ds-modal__close"
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="ds-modal__body">{children}</div>
        {footer != null ? <div className="ds-modal__footer">{footer}</div> : null}
      </>
    </ModalSurface>
  );
}
