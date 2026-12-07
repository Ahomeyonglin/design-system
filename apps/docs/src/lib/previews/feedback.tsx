import { useState } from 'react';
import { Alert, type AlertTone } from '@ahomeyonglin/ui/Alert';
import { Button } from '@ahomeyonglin/ui/Button';
import { Drawer } from '@ahomeyonglin/ui/Drawer';
import { Empty } from '@ahomeyonglin/ui/Empty';
import { Link } from '@ahomeyonglin/ui/Link';
import { Modal } from '@ahomeyonglin/ui/Modal';
import { NotificationProvider, useNotification } from '@ahomeyonglin/ui/Notification';
import { Popconfirm } from '@ahomeyonglin/ui/Popconfirm';
import { Popover } from '@ahomeyonglin/ui/Popover';
import { Progress, type ProgressTone } from '@ahomeyonglin/ui/Progress';
import { Result, type ResultTone } from '@ahomeyonglin/ui/Result';
import { Skeleton } from '@ahomeyonglin/ui/Skeleton';
import { Spinner } from '@ahomeyonglin/ui/Spinner';
import { Text } from '@ahomeyonglin/ui/Text';
import { ToastProvider, useToast } from '@ahomeyonglin/ui/Toast';
import { Tooltip } from '@ahomeyonglin/ui/Tooltip';
import type { PreviewId, PreviewState } from '../preview-registry';

function TooltipPreview() {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip content="删除后无法恢复" open={open} onOpenChange={setOpen}>
      <Button variant="secondary">悬停或聚焦查看说明</Button>
    </Tooltip>
  );
}

function PopoverPreview() {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      content={<Text>浮层里可以放任意节点：说明、表单或一组快捷操作。</Text>}
    >
      <Button variant="secondary">点击查看浮层</Button>
    </Popover>
  );
}

function PopconfirmPreview() {
  const [open, setOpen] = useState(false);

  return (
    <Popconfirm
      open={open}
      onOpenChange={setOpen}
      title="删除这个文件？"
      description="删除后无法恢复。"
      confirmText="删除"
      cancelText="取消"
    >
      <Button variant="secondary">删除文件</Button>
    </Popconfirm>
  );
}

function ModalPreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开对话框</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="删除 3 个文件"
        closeLabel="关闭对话框"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setOpen(false)}>删除</Button>
          </>
        }
      >
        删除后无法恢复，请确认这些文件不再需要。
      </Modal>
    </>
  );
}

function DrawerPreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开抽屉</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="筛选条件"
        closeLabel="关闭抽屉"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              重置
            </Button>
            <Button onClick={() => setOpen(false)}>应用</Button>
          </>
        }
      >
        <Text>抽屉用于在不离开当前页面的情况下查看或编辑一组内容。</Text>
      </Drawer>
    </>
  );
}

function ToastPreviewItem() {
  const toast = useToast();

  return (
    <Button onClick={() => toast.show({ title: '设置已保存', tone: 'success' })}>
      显示轻提示
    </Button>
  );
}

function ToastPreview() {
  return (
    <ToastProvider>
      <ToastPreviewItem />
    </ToastProvider>
  );
}

function NotificationPreviewItem() {
  const notification = useNotification();

  return (
    <Button onClick={() => notification.show({ title: '导出完成', tone: 'info' })}>
      显示通知
    </Button>
  );
}

function NotificationPreview() {
  return (
    <NotificationProvider>
      <NotificationPreviewItem />
    </NotificationProvider>
  );
}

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

  if (id === 'Tooltip') {
    return <TooltipPreview />;
  }

  if (id === 'Popover') {
    return <PopoverPreview />;
  }

  if (id === 'Popconfirm') {
    return <PopconfirmPreview />;
  }

  if (id === 'Modal') {
    return <ModalPreview />;
  }

  if (id === 'Drawer') {
    return <DrawerPreview />;
  }

  if (id === 'Toast') {
    return <ToastPreview />;
  }

  if (id === 'Notification') {
    return <NotificationPreview />;
  }

  if (id === 'Progress') {
    return (
      <Progress
        tone={(state.tone ?? 'brand') as ProgressTone}
        label="上传进度"
        value={state.state === 'indeterminate' ? undefined : 68}
      />
    );
  }

  if (id === 'Result') {
    return (
      <Result
        tone={(state.tone ?? 'info') as ResultTone}
        title="文件已上传"
        description="可以在项目文件的「最近上传」里找到它。"
        actions={
          <>
            <Button>查看文件</Button>
            <Button variant="secondary">继续上传</Button>
          </>
        }
      />
    );
  }

  if (id === 'Skeleton') {
    return <Skeleton lines={3} />;
  }

  return null;
}
