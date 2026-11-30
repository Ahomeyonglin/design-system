import { useState } from 'react';
import type { ReactNode } from 'react';
import { Tag, type TagTone } from '@ahomeyonglin/ui/Tag';
import { Badge, type BadgeVariant } from '@ahomeyonglin/ui/Badge';
import { Alert, type AlertTone } from '@ahomeyonglin/ui/Alert';
import { Avatar } from '@ahomeyonglin/ui/Avatar';
import { Button, type ButtonVariant } from '@ahomeyonglin/ui/Button';
import { Card } from '@ahomeyonglin/ui/Card';
import { Divider } from '@ahomeyonglin/ui/Divider';
import { Empty } from '@ahomeyonglin/ui/Empty';
import { Spinner } from '@ahomeyonglin/ui/Spinner';
import { Icon, type IconName } from '@ahomeyonglin/ui/Icon';
import { Link } from '@ahomeyonglin/ui/Link';
import { Text, type TextTone, type TextVariant } from '@ahomeyonglin/ui/Text';
import { TextField } from '@ahomeyonglin/ui/TextField';
import { PREVIEW_IDS, type PreviewId, type PreviewState } from './preview-registry';

export type { PreviewState } from './preview-registry';
export { previewStates } from './preview-registry';

function TextPreview({ state }: { state: PreviewState }) {
  return (
    <Text
      as="p"
      variant={(state.variant ?? 'body.md') as TextVariant}
      tone={(state.tone ?? 'primary') as TextTone}
    >
      设计系统 Design System 0123
    </Text>
  );
}

function ButtonPreview({ state }: { state: PreviewState }) {
  return (
    <Button
      variant={(state.variant ?? 'primary') as ButtonVariant}
      disabled={state.disabled}
    >
      保存
    </Button>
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
      value={value}
      onChange={setValue}
      disabled={mode === 'disabled'}
    />
  );
}

function CardPreview() {
  return (
    <Card>
      <Text as="p" variant="heading.md">
        项目概览
      </Text>
      <Text as="p" tone="secondary">
        卡片承载同一主题下的相关内容。
      </Text>
    </Card>
  );
}

function TagPreview({ state }: { state: PreviewState }) {
  const [removed, setRemoved] = useState(false);
  const tone = (state.tone ?? 'neutral') as TagTone;

  if (removed) {
    return <Tag tone="neutral">已移除</Tag>;
  }

  return (
    <>
      <Tag tone={tone}>状态</Tag>{' '}
      <Tag tone={tone} closable onClose={() => setRemoved(true)}>
        可移除
      </Tag>
    </>
  );
}

function BadgePreview({ state }: { state: PreviewState }) {
  const variant = (state.variant ?? 'count') as BadgeVariant;

  return variant === 'dot' ? (
    <Badge variant="dot" label="有新消息">
      <Icon name="calendar" />
    </Badge>
  ) : (
    <Badge count={12} maxCount={99} label="12 条未读消息">
      <Icon name="calendar" />
    </Badge>
  );
}

function IconPreview({ state }: { state: PreviewState }) {  return (
    <Text as="p" variant="body.md">
      <Icon name={(state.variant ?? 'check') as IconName} label="已完成" /> 已保存
    </Text>
  );
}

function LinkPreview() {
  return (
    <Text as="p" variant="body.md">
      <Link href="#link-preview">查看详情</Link>
      {' · '}
      <Link href="https://example.com" external>
        外部文档
      </Link>
    </Text>
  );
}

function DividerPreview() {
  return <Divider>或</Divider>;
}

function AvatarPreview() {
  return <Avatar name="林一" />;
}

function EmptyPreview() {
  return (
    <Empty
      title="暂无项目"
      description="创建第一个项目后会显示在这里。"
      action={<Button>新建项目</Button>}
    />
  );
}

function AlertPreview({ state }: { state: PreviewState }) {
  return (
    <Alert
      tone={(state.tone ?? 'info') as AlertTone}
      title="请检查输入内容"
      description="有 2 个字段需要修正后才能继续。"
      action={<Button variant="ghost">查看详情</Button>}
    />
  );
}

function SpinnerPreview() {
  return <Spinner />;
}

const PREVIEW_MAP: Record<PreviewId, (state: PreviewState) => ReactNode> = {
  Alert: (state) => <AlertPreview state={state} />,
  Avatar: () => <AvatarPreview />,
  Badge: (state) => <BadgePreview state={state} />,
  Divider: () => <DividerPreview />,
  Empty: () => <EmptyPreview />,
  Link: () => <LinkPreview />,
  Spinner: () => <SpinnerPreview />,
  Tag: (state) => <TagPreview state={state} />,
  Button: (state) => <ButtonPreview state={state} />,
  Card: () => <CardPreview />,
  Icon: (state) => <IconPreview state={state} />,
  Text: (state) => <TextPreview state={state} />,
  TextField: (state) => <TextFieldPreview state={state} />,
};

export function hasPreview(id: string): boolean {
  return PREVIEW_IDS.includes(id as PreviewId);
}

export function ComponentPreview({ id, state = {} }: { id: string; state?: PreviewState }) {
  const render = PREVIEW_MAP[id as PreviewId];
  return render ? render(state) : null;
}
