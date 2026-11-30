import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import './Tag.css';

export type TagTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export type TagProps = {
  tone?: TagTone;
  closable?: boolean;
  onClose?: () => void;
  children: ReactNode;
};

export function Tag({ tone = 'neutral', closable = false, onClose, children }: TagProps) {
  return (
    <span className="ds-tag" data-tone={tone}>
      {children}
      {closable ? (
        <button
          className="ds-tag__close"
          type="button"
          aria-label="移除"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      ) : null}
    </span>
  );
}
