import { useId, type ChangeEvent } from 'react';
import { Icon } from '../Icon/Icon.js';
import './InputNumber.css';

export type InputNumberProps = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
};

export function InputNumber({
  value,
  onChange,
  label,
  min,
  max,
  step = 1,
  disabled = false,
}: InputNumberProps) {
  const inputId = useId();

  const clamp = (next: number) => {
    if (min !== undefined && next < min) {
      return min;
    }
    if (max !== undefined && next > max) {
      return max;
    }
    return next;
  };

  const update = (next: number) => {
    if (Number.isNaN(next)) {
      return;
    }
    onChange(clamp(next));
  };

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value.trim();
    if (raw === '') {
      return;
    }
    update(Number(raw));
  };

  return (
    <div className="ds-input-number">
      <label className="ds-input-number__label" htmlFor={inputId}>
        {label}
      </label>
      <div className="ds-input-number__control" data-disabled={disabled || undefined}>
        <button
          className="ds-input-number__step"
          type="button"
          aria-label={`${label} 减少`}
          disabled={disabled}
          onClick={() => update(value - step)}
        >
          <Icon name="minus" />
        </button>
        <input
          className="ds-input-number__input"
          id={inputId}
          type="text"
          inputMode="decimal"
          value={String(value)}
          disabled={disabled}
          onChange={handleInput}
        />
        <button
          className="ds-input-number__step"
          type="button"
          aria-label={`${label} 增加`}
          disabled={disabled}
          onClick={() => update(value + step)}
        >
          <Icon name="plus" />
        </button>
      </div>
    </div>
  );
}
