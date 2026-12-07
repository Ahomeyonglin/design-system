import { createContext, useContext, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon.js';
import { useNoticeQueue, type NoticeApi } from '../../lib/notice/useNoticeQueue.js';
import type { NoticeTone } from '../../lib/notice/queue.js';
import './Toast.css';

export type ToastTone = NoticeTone;

export type ToastProps = {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
};

const ICON_BY_TONE: Record<ToastTone, IconName> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  danger: 'error',
};

/** 单条轻提示：由 ToastProvider 渲染，业务代码通过 useToast() 触发。 */
export function Toast({ title, description, tone = 'info' }: ToastProps) {
  return (
    <div className="ds-toast" data-tone={tone}>
      <span className="ds-toast__icon">
        <Icon name={ICON_BY_TONE[tone]} />
      </span>
      <span className="ds-toast__content">
        <span className="ds-toast__title">{title}</span>
        {description != null ? (
          <span className="ds-toast__description">{description}</span>
        ) : null}
      </span>
    </div>
  );
}

const ToastContext = createContext<NoticeApi | null>(null);

export type ToastProviderProps = {
  children: ReactNode;
};

/** 轻提示宿主：挂载一次，渲染顶部居中的 aria-live 区域，最多同时 3 条。 */
export function ToastProvider({ children }: ToastProviderProps) {
  const { items, api } = useNoticeQueue(3000);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="ds-toast__region" role="status" aria-live="polite">
        {items.map((item) => (
          <Toast
            key={item.id}
            title={item.title}
            description={item.description}
            tone={item.tone}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** 取到提示 API：show 显示一条，dismiss 立即移除。 */
export function useToast(): NoticeApi {
  const api = useContext(ToastContext);
  if (!api) {
    throw new Error('useToast 必须在 ToastProvider 内使用');
  }
  return api;
}
