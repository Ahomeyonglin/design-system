import { createContext, useContext, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon.js';
import { useNoticeQueue, type NoticeApi } from '../../lib/notice/useNoticeQueue.js';
import type { NoticeTone } from '../../lib/notice/queue.js';
import './Notification.css';

export type NotificationTone = NoticeTone;

export type NotificationProps = {
  title: ReactNode;
  description?: ReactNode;
  tone?: NotificationTone;
};

const ICON_BY_TONE: Record<NotificationTone, IconName> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'error',
};

/** 单条通知：由 NotificationProvider 渲染，业务代码通过 useNotification() 触发。 */
export function Notification({ title, description, tone = 'info' }: NotificationProps) {
  return (
    <div className="ds-notification" data-tone={tone}>
      <span className="ds-notification__icon">
        <Icon name={ICON_BY_TONE[tone]} />
      </span>
      <span className="ds-notification__content">
        <span className="ds-notification__title">{title}</span>
        {description != null ? (
          <span className="ds-notification__description">{description}</span>
        ) : null}
      </span>
    </div>
  );
}

const NotificationContext = createContext<NoticeApi | null>(null);

export type NotificationProviderProps = {
  children: ReactNode;
};

/** 通知宿主：挂载一次，渲染右上角堆叠的 aria-live 区域，默认 5 秒关闭。 */
export function NotificationProvider({ children }: NotificationProviderProps) {
  const { items, api } = useNoticeQueue(5000);

  return (
    <NotificationContext.Provider value={api}>
      {children}
      <div className="ds-notification__region" role="status" aria-live="polite">
        {items.map((item) => (
          <Notification
            key={item.id}
            title={item.title}
            description={item.description}
            tone={item.tone}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

/** 取到通知 API：show 显示一条，dismiss 立即移除。 */
export function useNotification(): NoticeApi {
  const api = useContext(NotificationContext);
  if (!api) {
    throw new Error('useNotification 必须在 NotificationProvider 内使用');
  }
  return api;
}
