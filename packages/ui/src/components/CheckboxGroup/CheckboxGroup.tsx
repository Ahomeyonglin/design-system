import type { ReactNode } from 'react';
import {
  ChoiceGroupContext,
  type ChoiceGroup,
} from '../../lib/form-group/choice-group.js';
import './CheckboxGroup.css';

export type CheckboxGroupProps = {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  name?: string;
  children: ReactNode;
};

export function CheckboxGroup({
  value,
  onChange,
  disabled = false,
  name,
  children,
}: CheckboxGroupProps) {
  const group: ChoiceGroup = {
    name,
    disabled,
    value,
    isSelected: (optionValue) => value.includes(optionValue),
    select: (optionValue, checked) => {
      onChange(
        checked
          ? [...value, optionValue]
          : value.filter((item) => item !== optionValue),
      );
    },
  };

  return (
    <ChoiceGroupContext.Provider value={group}>
      <div className="ds-checkbox-group" role="group">
        {children}
      </div>
    </ChoiceGroupContext.Provider>
  );
}
