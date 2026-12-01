import type { ChangeEvent, ReactNode } from 'react';
import { useChoiceGroup } from '../../lib/form-group/choice-group.js';
import './Radio.css';

export type RadioProps = {
  value: string;
  disabled?: boolean;
  children: ReactNode;
};

export function Radio({ value, disabled = false, children }: RadioProps) {
  const group = useChoiceGroup();

  if (!group) {
    throw new Error('Radio 必须放在 RadioGroup 内使用。');
  }

  const isDisabled = disabled || group.disabled;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    group.select(value, event.target.checked);
  };

  return (
    <label className="ds-radio" data-disabled={isDisabled || undefined}>
      <span className="ds-radio__control">
        <input
          className="ds-radio__input"
          type="radio"
          value={value}
          name={group.name}
          checked={group.isSelected(value)}
          disabled={isDisabled}
          onChange={handleChange}
        />
        <span className="ds-radio__mark" aria-hidden="true" />
      </span>
      <span className="ds-radio__label">{children}</span>
    </label>
  );
}
