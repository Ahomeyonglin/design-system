import { useId, type ReactNode } from 'react';
import './field.css';

export interface FieldControlProps {
  id: string;
  describedBy?: string;
  invalid: boolean;
}

export interface FieldFrameProps {
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  id?: string;
  children: (control: FieldControlProps) => ReactNode;
}

/**
 * 字段外壳：标签、说明、错误三段式，与 TextField 的字段结构保持一致。
 * 只给组件内部使用，不进 registry。
 */
export function FieldFrame({
  label,
  description,
  error,
  required = false,
  id,
  children,
}: FieldFrameProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const descriptionId = `${controlId}-description`;
  const errorId = `${controlId}-error`;
  const describedBy = error ? errorId : description ? descriptionId : undefined;

  return (
    <div className="ds-field">
      <label className="ds-field__label" htmlFor={controlId}>
        {label}
        {required ? (
          <span className="ds-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children({ id: controlId, describedBy, invalid: Boolean(error) })}
      {error ? (
        <span className="ds-field__error" id={errorId}>
          {error}
        </span>
      ) : description ? (
        <span className="ds-field__description" id={descriptionId}>
          {description}
        </span>
      ) : null}
    </div>
  );
}
