import { useState } from 'react';
import { Avatar } from '@ahomeyonglin/ui/Avatar';
import { Badge, type BadgeVariant } from '@ahomeyonglin/ui/Badge';
import { Tag, type TagTone } from '@ahomeyonglin/ui/Tag';
import type { PreviewId, PreviewState } from '../preview-registry';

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
      <Avatar name="林一" />
    </Badge>
  ) : (
    <Badge count={12} maxCount={99} label="12 条未读消息">
      <Avatar name="林一" />
    </Badge>
  );
}

export default function MarkerPreview({ id, state }: { id: PreviewId; state: PreviewState }) {
  if (id === 'Tag') {
    return <TagPreview state={state} />;
  }

  if (id === 'Badge') {
    return <BadgePreview state={state} />;
  }

  return null;
}
