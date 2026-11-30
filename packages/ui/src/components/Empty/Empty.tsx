import type { ReactNode } from 'react';
import './Empty.css';

export type EmptyProps = {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

export function Empty({ title, description, action }: EmptyProps) {
  return (
    <div className="ds-empty">
      {title != null ? <div className="ds-empty__title">{title}</div> : null}
      {description != null ? <div className="ds-empty__description">{description}</div> : null}
      {action != null ? <div className="ds-empty__action">{action}</div> : null}
    </div>
  );
}
