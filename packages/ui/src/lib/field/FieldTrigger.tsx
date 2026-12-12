import type { ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from '../../components/Icon/Icon.js';
import './field.css';

export interface FieldTriggerProps {
  id: string;
  display?: string | null;
  placeholder: string;
  icon: IconName;
  describedBy?: string;
  invalid: boolean;
  disabled?: boolean;
  name?: string;
  referenceProps: Record<string, unknown>;
  setReference: (node: HTMLButtonElement | null) => void;
}

/**
 * 触发式字段的只读触发器：按钮 + 展示值 + 指示图标。
 * 不复用 TextField，因为它需要 aria-haspopup / aria-expanded 与只读展示。
 */
export function FieldTrigger({
  id,
  display,
  placeholder,
  icon,
  describedBy,
  invalid,
  disabled = false,
  name,
  referenceProps,
  setReference,
}: FieldTriggerProps) {
  const interactionProps = referenceProps as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <>
      <button
        {...interactionProps}
        ref={setReference}
        className="ds-field__trigger"
        id={id}
        type="button"
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      >
        <span className="ds-field__value" data-empty={display ? undefined : true}>
          {display || placeholder}
        </span>
        <span className="ds-field__icon" aria-hidden="true">
          <Icon name={icon} />
        </span>
      </button>
      {name ? <input type="hidden" name={name} value={display ?? ''} /> : null}
    </>
  );
}
