import { useState } from 'react';
import { Cascader } from '@ahomeyonglin/ui/Cascader';
import { Checkbox } from '@ahomeyonglin/ui/Checkbox';
import { CheckboxGroup } from '@ahomeyonglin/ui/CheckboxGroup';
import { ColorPicker } from '@ahomeyonglin/ui/ColorPicker';
import { DatePicker } from '@ahomeyonglin/ui/DatePicker';
import { DateRangePicker } from '@ahomeyonglin/ui/DateRangePicker';
import { Form } from '@ahomeyonglin/ui/Form';
import { FormItem } from '@ahomeyonglin/ui/FormItem';
import { InputNumber } from '@ahomeyonglin/ui/InputNumber';
import { Radio } from '@ahomeyonglin/ui/Radio';
import { RadioGroup } from '@ahomeyonglin/ui/RadioGroup';
import { Option, Select } from '@ahomeyonglin/ui/Select';
import { Slider } from '@ahomeyonglin/ui/Slider';
import { Switch } from '@ahomeyonglin/ui/Switch';
import { TextField } from '@ahomeyonglin/ui/TextField';
import { TimePicker } from '@ahomeyonglin/ui/TimePicker';
import { Transfer } from '@ahomeyonglin/ui/Transfer';
import { TreeSelect } from '@ahomeyonglin/ui/TreeSelect';
import { Upload } from '@ahomeyonglin/ui/Upload';
import type { PreviewId, PreviewState } from '../preview-registry';

const treeItems = [
  {
    key: 'design',
    label: '设计',
    children: [
      { key: 'tokens', label: 'Token' },
      { key: 'components', label: '组件' },
    ],
  },
  {
    key: 'engineering',
    label: '工程',
    children: [
      { key: 'ci', label: '持续集成' },
      { key: 'release', label: '发版' },
    ],
  },
];

const cascaderOptions = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖' },
          { value: 'binjiang', label: '滨江' },
        ],
      },
    ],
  },
  {
    value: 'guangdong',
    label: '广东',
    children: [
      {
        value: 'shenzhen',
        label: '深圳',
        children: [{ value: 'nanshan', label: '南山' }],
      },
    ],
  },
];


function ColorPickerPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<string | null>(null);

  return <ColorPicker label="品牌色" value={value} onChange={setValue} disabled={state.disabled} />;
}

function DatePickerPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<string | null>('2026-12-09');

  return (
    <DatePicker
      label="生效日期"
      placeholder="选择日期"
      value={value}
      onChange={setValue}
      min="2026-12-01"
      max="2026-12-31"
      error={state.state === 'error' ? '请选择一个工作日。' : undefined}
      disabled={state.disabled}
    />
  );
}

function DateRangePickerPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<{ start: string | null; end: string | null }>({
    start: '2026-12-01',
    end: '2026-12-05',
  });

  return (
    <DateRangePicker
      label="报表周期"
      placeholder="选择起止日期"
      value={value}
      onChange={setValue}
      disabled={state.disabled}
    />
  );
}

function TimePickerPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<string | null>('09:30');

  return (
    <TimePicker
      label="提醒时间"
      placeholder="选择时间"
      value={value}
      onChange={setValue}
      disabled={state.disabled}
    />
  );
}

function TreeSelectPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<string | null>('components');

  return (
    <TreeSelect
      label="归属模块"
      placeholder="选择模块"
      items={treeItems}
      value={value}
      onChange={setValue}
      disabled={state.disabled}
    />
  );
}

function CascaderPreview({ state }: { state: PreviewState }) {
  const [value, setValue] = useState<string[]>(['zhejiang', 'hangzhou', 'xihu']);

  return (
    <Cascader
      label="所在地区"
      placeholder="选择地区"
      options={cascaderOptions}
      value={value}
      onChange={setValue}
      disabled={state.disabled}
    />
  );
}

function TransferPreview({ state }: { state: PreviewState }) {
  const [targetKeys, setTargetKeys] = useState<string[]>(['tokens']);

  return (
    <Transfer
      label="模块权限"
      items={[
        { key: 'tokens', label: 'Token' },
        { key: 'components', label: '组件' },
        { key: 'docs', label: '文档站' },
        { key: 'ci', label: '持续集成' },
      ]}
      sourceTitle="可分配"
      targetTitle="已分配"
      targetKeys={targetKeys}
      onChange={setTargetKeys}
      disabled={state.disabled}
    />
  );
}

function UploadPreview({ state }: { state: PreviewState }) {
  return (
    <Upload
      label="导入配置"
      prompt="点击或拖拽文件到这里"
      hint="支持 JSON / YAML，单个文件不超过 2 MB"
      accept=".json,.yml,.yaml"
      statusLabels={{ uploading: '上传中', done: '已完成', error: '上传失败' }}
      onUpload={(file) =>
        new Promise((resolve, reject) => {
          window.setTimeout(() => {
            if (state.state === 'error') {
              reject(new Error('mock failure'));
              return;
            }
            resolve();
          }, 600);
          void file;
        })
      }
      disabled={state.disabled}
    />
  );
}

function FormPreviewPage({ state }: { state: PreviewState }) {
  const [channels, setChannels] = useState<string[]>(['im']);
  const [mode, setMode] = useState('manual');

  return (
    <Form columns={2}>
      <FormItem
        label="通知渠道"
        required
        description="选择接收发版通知的渠道。"
        error={state.state === 'error' ? '至少选择一个渠道。' : undefined}
      >
        <CheckboxGroup value={channels} onChange={setChannels} name="preview-channels">
          <Checkbox value="im">即时消息</Checkbox>
          <Checkbox value="email">邮件</Checkbox>
        </CheckboxGroup>
      </FormItem>
      <FormItem label="发版方式" htmlFor="preview-release-mode">
        <RadioGroup
          name="preview-release-mode"
          value={mode}
          onChange={setMode}
          disabled={state.disabled}
        >
          <Radio value="manual">手动发版</Radio>
          <Radio value="auto">自动发版</Radio>
        </RadioGroup>
      </FormItem>
    </Form>
  );
}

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
  if (id === 'ColorPicker') {
    return <ColorPickerPreview state={state} />;
  }

  if (id === 'DatePicker') {
    return <DatePickerPreview state={state} />;
  }

  if (id === 'DateRangePicker') {
    return <DateRangePickerPreview state={state} />;
  }

  if (id === 'TimePicker') {
    return <TimePickerPreview state={state} />;
  }

  if (id === 'TreeSelect') {
    return <TreeSelectPreview state={state} />;
  }

  if (id === 'Cascader') {
    return <CascaderPreview state={state} />;
  }

  if (id === 'Transfer') {
    return <TransferPreview state={state} />;
  }

  if (id === 'Upload') {
    return <UploadPreview state={state} />;
  }

  if (id === 'Form' || id === 'FormItem') {
    return <FormPreviewPage state={state} />;
  }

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
