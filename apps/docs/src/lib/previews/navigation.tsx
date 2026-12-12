import { useState } from 'react';
import { Anchor } from '@ahomeyonglin/ui/Anchor';
import { Breadcrumb } from '@ahomeyonglin/ui/Breadcrumb';
import { Button } from '@ahomeyonglin/ui/Button';
import { Dropdown } from '@ahomeyonglin/ui/Dropdown';
import { Link } from '@ahomeyonglin/ui/Link';
import { Menu } from '@ahomeyonglin/ui/Menu';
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

function MenuPreview() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>(['overview']);
  const [openKeys, setOpenKeys] = useState<string[]>(['settings']);

  return (
    <Menu
      items={[
        { key: 'overview', label: '概览' },
        {
          key: 'settings',
          type: 'submenu',
          label: '设置',
          children: [
            { key: 'profile', label: '个人资料' },
            { key: 'security', label: '安全' },
          ],
        },
        {
          key: 'team',
          type: 'group',
          label: '协作',
          children: [
            { key: 'members', label: '成员' },
            { key: 'roles', label: '角色' },
          ],
        },
      ]}
      selectedKeys={selectedKeys}
      onSelect={(key) => setSelectedKeys([key])}
      openKeys={openKeys}
      onOpenChange={setOpenKeys}
    />
  );
}

function DropdownPreview() {
  return (
    <Dropdown
      items={[
        { key: 'edit', label: '编辑' },
        { key: 'duplicate', label: '复制' },
        { key: 'delete', label: '删除', danger: true },
      ]}
    >
      <Button variant="secondary">更多操作</Button>
    </Dropdown>
  );
}

function AnchorPreview() {
  return (
    <Anchor
      items={[
        { key: 'overview', href: '#anchor-overview', title: '概览' },
        { key: 'usage', href: '#anchor-usage', title: '用法' },
        { key: 'tokens', href: '#anchor-tokens', title: 'Token' },
      ]}
    />
  );
}

export default function NavigationPreview({ id }: { id: PreviewId; state: PreviewState }) {
  if (id === 'Menu') {
    return <MenuPreview />;
  }

  if (id === 'Dropdown') {
    return <DropdownPreview />;
  }

  if (id === 'Anchor') {
    return <AnchorPreview />;
  }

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
