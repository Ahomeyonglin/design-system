import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon.js';
import './Result.css';

export type ResultTone = 'info' | 'success' | 'warning' | 'danger';

const ICON_BY_TONE: Record<ResultTone, IconName> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'error',
};

export type ResultProps = {
  tone?: ResultTone;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
};

/** 结果块：任务结束后的静态结论，可带说明与下一步操作。 */
export function Result({ tone = 'info', title, description, actions }: ResultProps) {
  return (
    <div className="ds-result" data-tone={tone}>
      <span className="ds-result__icon">
        <Icon name={ICON_BY_TONE[tone]} />
      </span>
      <span className="ds-result__title">{title}</span>
      {description != null ? <span className="ds-result__description">{description}</span> : null}
      {actions != null ? <span className="ds-result__actions">{actions}</span> : null}
    </div>
  );
}
