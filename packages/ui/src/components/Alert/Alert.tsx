import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon.js';
import './Alert.css';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

const ICON_BY_TONE: Record<AlertTone, IconName> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'error',
};

export type AlertProps = {
  tone?: AlertTone;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
};

export function Alert({ tone = 'info', title, description, action }: AlertProps) {
  const urgent = tone === 'warning' || tone === 'danger';

  return (
    <div className="ds-alert" data-tone={tone} role={urgent ? 'alert' : 'status'}>
      <span className="ds-alert__icon">
        <Icon name={ICON_BY_TONE[tone]} />
      </span>
      <span className="ds-alert__title">{title}</span>
      {description != null ? <div className="ds-alert__description">{description}</div> : null}
      {action != null ? <div className="ds-alert__action">{action}</div> : null}
    </div>
  );
}
