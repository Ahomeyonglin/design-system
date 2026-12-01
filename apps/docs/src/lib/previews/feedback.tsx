import { Alert, type AlertTone } from '@ahomeyonglin/ui/Alert';
import { Button } from '@ahomeyonglin/ui/Button';
import { Empty } from '@ahomeyonglin/ui/Empty';
import { Link } from '@ahomeyonglin/ui/Link';
import { Spinner } from '@ahomeyonglin/ui/Spinner';
import type { PreviewId, PreviewState } from '../preview-registry';

export default function FeedbackPreview({ id, state }: { id: PreviewId; state: PreviewState }) {
  if (id === 'Alert') {
    return (
      <Alert
        tone={(state.tone ?? 'info') as AlertTone}
        title="请检查输入内容"
        description="有 2 个字段需要修正后才能继续。"
        action={<Link href="#alert-preview">查看详情</Link>}
      />
    );
  }

  if (id === 'Empty') {
    return (
      <Empty
        title="暂无项目"
        description="创建第一个项目后会显示在这里。"
        action={<Button>新建项目</Button>}
      />
    );
  }

  if (id === 'Spinner') {
    return <Spinner />;
  }

  return null;
}
