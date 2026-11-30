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
      <div className="ds-alert__header">
        <span className="ds-alert__leading">
          <Icon name={ICON_BY_TONE[tone]} />
          <span className="ds-alert__title">{title}</span>
        </span>
        {action != null ? <div className="ds-alert__action">{action}</div> : null}
      </div>
      {description != null ? <div className="ds-alert__description">{description}</div> : null}
    </div>
  );
}
