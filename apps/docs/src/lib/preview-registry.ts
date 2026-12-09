export interface PreviewState {
  variant?: string;
  tone?: string;
  disabled?: boolean;
  state?: string;
}

/**
 * 有预览的组件登记表。
 * 新增组件必须在此登记，或加入 NO_PREVIEW 并写明原因，否则 docs test 失败。
 */
export const PREVIEW_IDS = ['Alert', 'Avatar', 'Badge', 'Breadcrumb', 'Button', 'Card', 'Checkbox', 'CheckboxGroup', 'Collapse', 'CollapseItem', 'Descriptions', 'Divider', 'Drawer', 'Empty', 'Icon', 'InputNumber', 'Link', 'Modal', 'Notification', 'Pagination', 'Popconfirm', 'Popover', 'Progress', 'Radio', 'RadioGroup', 'Result', 'Segmented', 'Select', 'Skeleton', 'Slider', 'Spinner', 'Statistic', 'Steps', 'Switch', 'Tab', 'Table', 'Tabs', 'Tag', 'Text', 'TextField', 'Timeline', 'Toast', 'Tooltip'] as const;

export type PreviewId = (typeof PREVIEW_IDS)[number];

/** 明确不做预览的组件：键为组件 ID，值为原因。 */
export const NO_PREVIEW: Record<string, string> = {};

const PREVIEW_STATES: Record<string, string[]> = {
  Progress: ['determinate', 'indeterminate'],
  Select: ['single', 'multiple', 'searchable'],
  TextField: ['default', 'multiline', 'error', 'disabled'],
  Table: ['loading', 'empty'],
};

export function previewStates(id: string): string[] {
  return PREVIEW_STATES[id] ?? [];
}
