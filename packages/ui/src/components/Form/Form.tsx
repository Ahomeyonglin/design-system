import type { ReactNode } from 'react';
import './Form.css';

export type FormProps = {
  columns?: 1 | 2;
  children: ReactNode;
};

/**
 * 表单排版容器：只负责列数与字段间距，不拦截提交、不维护字段状态。
 */
export function Form({ columns = 1, children }: FormProps) {
  return (
    <form className="ds-form" data-columns={columns}>
      {children}
    </form>
  );
}
