import { useState } from 'react';
import { Breadcrumb } from '@ahomeyonglin/ui/Breadcrumb';
import { Link } from '@ahomeyonglin/ui/Link';
import { Pagination } from '@ahomeyonglin/ui/Pagination';
import { Steps } from '@ahomeyonglin/ui/Steps';
import { Tab } from '@ahomeyonglin/ui/Tab';
import { Tabs } from '@ahomeyonglin/ui/Tabs';
import { Text } from '@ahomeyonglin/ui/Text';
import type { PreviewId, PreviewState } from '../preview-registry';

function TabsPreview() {
  const [value, setValue] = useState('overview');

  return (
    <Tabs value={value} onChange={setValue}>
      <Tab value="overview" label="概览">
        <Text as="p" variant="body.sm" tone="secondary">
          概览面板展示项目的整体状态。
        </Text>
      </Tab>
      <Tab value="members" label="成员">
        <Text as="p" variant="body.sm" tone="secondary">
          成员面板展示可以访问这个项目的人。
        </Text>
      </Tab>
      <Tab value="archive" label="已归档" disabled>
        <Text as="p" variant="body.sm" tone="secondary">
          已归档面板。
        </Text>
      </Tab>
    </Tabs>
  );
}

function PaginationPreview() {
  const [page, setPage] = useState(3);

  return (
    <Pagination
      page={page}
      pageCount={12}
      onChange={setPage}
      label="分页导航"
      prevLabel="上一页"
      nextLabel="下一页"
    />
  );
}

function StepsPreview() {
  return (
    <Steps
      current={1}
      items={[
        { key: 'create', title: '创建项目', description: '填写名称与描述' },
        { key: 'config', title: '配置权限', description: '选择可以访问的成员' },
        { key: 'done', title: '完成' },
      ]}
    />
  );
}

export default function NavigationPreview({ id }: { id: PreviewId; state: PreviewState }) {
  if (id === 'Link') {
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

  if (id === 'Breadcrumb') {
    return (
      <Breadcrumb
        label="面包屑导航"
        items={[
          { label: '项目', href: '#breadcrumb-preview' },
          { label: '设置', href: '#breadcrumb-preview' },
          { label: '成员' },
        ]}
      />
    );
  }

  if (id === 'Pagination') {
    return <PaginationPreview />;
  }

  if (id === 'Steps') {
    return <StepsPreview />;
  }

  if (id === 'Tabs') {
    return <TabsPreview />;
  }

  if (id === 'Tab') {
    return (
      <Tabs value="one" onChange={() => undefined}>
        <Tab value="one" label="标签">
          <Text as="p" variant="body.sm" tone="secondary">
            Tab 必须放在 Tabs 内，作为其中一个面板。
          </Text>
        </Tab>
      </Tabs>
    );
  }

  return null;
}
