import type { ChangeEvent, ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import { useChoiceGroup } from '../../lib/form-group/choice-group.js';
import './Checkbox.css';

export type CheckboxProps = {
  value: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  children: ReactNode;
};

export function Checkbox({
  value,
  checked = false,
  onChange,
  disabled = false,
  children,
}: CheckboxProps) {
  const group = useChoiceGroup();
  const isChecked = group ? group.isSelected(value) : checked;
  const isDisabled = disabled || (group?.disabled ?? false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (group) {
      group.select(value, event.target.checked);
      return;
    }
    onChange?.(event.target.checked);
  };

  return (
    <label className="ds-checkbox" data-disabled={isDisabled || undefined}>
      <span className="ds-checkbox__control">
        <input
          className="ds-checkbox__input"
          type="checkbox"
          value={value}
          name={group?.name}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
        />
        <span className="ds-checkbox__mark" aria-hidden="true">
          <Icon name="check" />
        </span>
      </span>
      <span className="ds-checkbox__label">{children}</span>
    </label>
  );
}
