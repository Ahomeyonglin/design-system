import { useState } from 'react';
import { TextField } from '@ahomeyonglin/ui/TextField';
import type { PreviewState } from '../preview-registry';

export default function FormPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState('design-system');
  const mode = state.state ?? 'default';

  return (
    <TextField
      label="项目名称"
      description="用于列表与导出文件名。"
      error={mode === 'error' ? '项目名称已存在。' : undefined}
      value={value}
      onChange={setValue}
      disabled={mode === 'disabled'}
    />
  );
}
