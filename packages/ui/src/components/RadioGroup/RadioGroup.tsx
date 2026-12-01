import type { ReactNode } from 'react';
import {
  ChoiceGroupContext,
  type ChoiceGroup,
} from '../../lib/form-group/choice-group.js';
import './RadioGroup.css';

export type RadioGroupProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  name?: string;
  children: ReactNode;
};

export function RadioGroup({
  value,
  onChange,
  disabled = false,
  name,
  children,
}: RadioGroupProps) {
  const group: ChoiceGroup = {
    name,
    disabled,
    value,
    isSelected: (optionValue) => value === optionValue,
    select: (optionValue, checked) => {
      if (checked) {
        onChange(optionValue);
      }
    },
  };

  return (
    <ChoiceGroupContext.Provider value={group}>
      <div className="ds-radio-group" role="radiogroup">
        {children}
      </div>
    </ChoiceGroupContext.Provider>
  );
}
