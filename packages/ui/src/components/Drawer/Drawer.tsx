import { useId, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import { ModalSurface } from '../../lib/overlay/ModalSurface.js';
import './Drawer.css';

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  closeLabel: string;
  children: ReactNode;
  footer?: ReactNode;
  dismissible?: boolean;
};

/** 侧向抽屉：从右侧滑出，与 Modal 共用模态底座。 */
export function Drawer({
  open,
  onClose,
  title,
  closeLabel,
  children,
  footer,
  dismissible = true,
}: DrawerProps) {
  const titleId = useId();

  return (
    <ModalSurface
      open={open}
      onClose={onClose}
      dismissible={dismissible}
      labelledBy={titleId}
      scrimClassName="ds-drawer__scrim"
      surfaceClassName="ds-drawer__surface"
    >
      <>
        <div className="ds-drawer__header">
          <h2 className="ds-drawer__title" id={titleId}>
            {title}
          </h2>
          <button
            className="ds-drawer__close"
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="ds-drawer__body">{children}</div>
        {footer != null ? <div className="ds-drawer__footer">{footer}</div> : null}
      </>
    </ModalSurface>
  );
}
