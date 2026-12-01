import { useState } from 'react';
import { Checkbox } from '@ahomeyonglin/ui/Checkbox';
import { CheckboxGroup } from '@ahomeyonglin/ui/CheckboxGroup';
import { InputNumber } from '@ahomeyonglin/ui/InputNumber';
import { Radio } from '@ahomeyonglin/ui/Radio';
import { RadioGroup } from '@ahomeyonglin/ui/RadioGroup';
import { Option, Select } from '@ahomeyonglin/ui/Select';
import { Slider } from '@ahomeyonglin/ui/Slider';
import { Switch } from '@ahomeyonglin/ui/Switch';
import { TextField } from '@ahomeyonglin/ui/TextField';
import type { PreviewId, PreviewState } from '../preview-registry';

function CheckboxPreview({ state }: { state: PreviewState }) {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox value="notify" checked={checked} onChange={setChecked} disabled={state.disabled}>
      接收发版通知
    </Checkbox>
  );
}

function CheckboxGroupPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<string[]>(['tokens', 'components']);

  return (
    <CheckboxGroup value={value} onChange={setValue} disabled={state.disabled} name="modules">
      <Checkbox value="tokens">Token</Checkbox>
      <Checkbox value="components">组件</Checkbox>
      <Checkbox value="docs">文档站</Checkbox>
    </CheckboxGroup>
  );
}

function RadioPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState('manual');

  return (
    <RadioGroup name="release" value={value} onChange={setValue} disabled={state.disabled}>
      <Radio value="manual">手动发版</Radio>
    </RadioGroup>
  );
}

function RadioGroupPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState('light');

  return (
    <RadioGroup name="theme" value={value} onChange={setValue} disabled={state.disabled}>
      <Radio value="light">浅色</Radio>
      <Radio value="dark">深色</Radio>
      <Radio value="system">跟随系统</Radio>
    </RadioGroup>
  );
}

function SwitchPreview({ state }: { state: PreviewState }) {
  const [checked, setChecked] = useState(true);

  return (
    <Switch
      checked={checked}
      onChange={setChecked}
      label="推送预览构建"
      disabled={state.disabled}
    />
  );
}

function SliderPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState(40);

  return (
    <Slider
      value={value}
      onChange={setValue}
      min={0}
      max={100}
      step={5}
      disabled={state.disabled}
    />
  );
}

function InputNumberPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState(4);

  return (
    <InputNumber
      label="并发构建数"
      value={value}
      onChange={setValue}
      min={1}
      max={16}
      disabled={state.disabled}
    />
  );
}

function SelectPreview({ state }: { state: PreviewState }) {
  const [single, setSingle] = useState('tokens');
  const [multiple, setMultiple] = useState<string[]>(['tokens']);
  const mode = state.state ?? 'single';

  const options = (
    <>
      <Option value="tokens">Token</Option>
      <Option value="components">组件</Option>
      <Option value="docs">文档站</Option>
    </>
  );

  if (mode === 'multiple') {
    return (
      <Select
        multiple
        value={multiple}
        onChange={(next) => setMultiple(Array.isArray(next) ? next : [next])}
        placeholder="选择模块"
        disabled={state.disabled}
      >
        {options}
      </Select>
    );
  }

  return (
    <Select
      searchable={mode === 'searchable'}
      value={single}
      onChange={(next) =>
        setSingle(Array.isArray(next) ? (next[next.length - 1] ?? '') : next)
      }
      placeholder="选择模块"
      disabled={state.disabled}
    >
      {options}
    </Select>
  );
}

function TextFieldPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState('design-system');
  const mode = state.state ?? 'default';

  return (
    <TextField
      label="项目名称"
      description="用于列表与导出文件名。"
      error={mode === 'error' ? '项目名称已存在。' : undefined}
      multiline={mode === 'multiline'}
      value={value}
      onChange={setValue}
      disabled={mode === 'disabled'}
    />
  );
}

export default function FormPreview({ id, state }: { id: PreviewId; state: PreviewState }) {
  if (id === 'Checkbox') {
    return <CheckboxPreview state={state} />;
  }

  if (id === 'CheckboxGroup') {
    return <CheckboxGroupPreview state={state} />;
  }

  if (id === 'Radio') {
    return <RadioPreview state={state} />;
  }

  if (id === 'RadioGroup') {
    return <RadioGroupPreview state={state} />;
  }

  if (id === 'Switch') {
    return <SwitchPreview state={state} />;
  }

  if (id === 'Slider') {
    return <SliderPreview state={state} />;
  }

  if (id === 'InputNumber') {
    return <InputNumberPreview state={state} />;
  }

  if (id === 'Select') {
    return <SelectPreview state={state} />;
  }

  return <TextFieldPreview state={state} />;
}
