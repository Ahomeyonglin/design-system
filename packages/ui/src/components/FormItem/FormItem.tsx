import { useId, type ReactNode } from 'react';
import './FormItem.css';

export type FormItemProps = {
  label: string;
  htmlFor?: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

/**
 * 字段排版单元：标签、必填标记、说明与错误文案。
 * 校验由使用方完成并通过 error 传入，组件不维护校验状态。
 */
export function FormItem({
  label,
  htmlFor,
  description,
  error,
  required = false,
  children,
}: FormItemProps) {
  const generatedId = useId();
  const labelId = `${htmlFor ?? generatedId}-label`;
  const descriptionId = `${htmlFor ?? generatedId}-description`;
  const errorId = `${htmlFor ?? generatedId}-error`;
  const describedBy = error ? errorId : description ? descriptionId : undefined;

  return (
    <div className="ds-form-item">
      <label className="ds-form-item__label" id={labelId} htmlFor={htmlFor}>
        {label}
        {required ? (
          <span className="ds-form-item__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <div
        className="ds-form-item__control"
        role="group"
        aria-labelledby={labelId}
        aria-describedby={describedBy}
      >
        {children}
      </div>
      {error ? (
        <span className="ds-form-item__error" id={errorId}>
          {error}
        </span>
      ) : description ? (
        <span className="ds-form-item__description" id={descriptionId}>
          {description}
        </span>
      ) : null}
    </div>
  );
}
