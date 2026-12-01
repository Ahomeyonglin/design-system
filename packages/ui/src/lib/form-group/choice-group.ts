import { createContext, useContext } from 'react';

/** 组当前选中值：单选为 string，多选为 string[]。 */
export type ChoiceGroupValue = string | readonly string[];

export interface ChoiceGroup {
  name?: string;
  disabled: boolean;
  value: ChoiceGroupValue;
  isSelected: (optionValue: string) => boolean;
  select: (optionValue: string, checked: boolean) => void;
}

/**
 * 选项组的下行通道：CheckboxGroup / RadioGroup 提供，Checkbox / Radio 消费。
 * 组内选中态只由组持有，子项不自行维护。
 */
export const ChoiceGroupContext = createContext<ChoiceGroup | null>(null);

export function useChoiceGroup(): ChoiceGroup | null {
  return useContext(ChoiceGroupContext);
}
