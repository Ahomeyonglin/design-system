import { useState } from 'react';
import { Avatar } from '@ahomeyonglin/ui/Avatar';
import { Button } from '@ahomeyonglin/ui/Button';
import { Calendar } from '@ahomeyonglin/ui/Calendar';
import { Card } from '@ahomeyonglin/ui/Card';
import { Carousel } from '@ahomeyonglin/ui/Carousel';
import { Collapse } from '@ahomeyonglin/ui/Collapse';
import { CollapseItem } from '@ahomeyonglin/ui/CollapseItem';
import { Descriptions } from '@ahomeyonglin/ui/Descriptions';
import { Image } from '@ahomeyonglin/ui/Image';
import { QRCode } from '@ahomeyonglin/ui/QRCode';
import { Segmented } from '@ahomeyonglin/ui/Segmented';
import { Statistic } from '@ahomeyonglin/ui/Statistic';
import { Table, type TableColumn, type TableRow } from '@ahomeyonglin/ui/Table';
import { Tag } from '@ahomeyonglin/ui/Tag';
import { Text } from '@ahomeyonglin/ui/Text';
import { Timeline } from '@ahomeyonglin/ui/Timeline';
import { Tree } from '@ahomeyonglin/ui/Tree';
import type { PreviewId, PreviewState } from '../preview-registry';

const TREE_ITEMS = [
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

const TABLE_ROWS: TableRow[] = [
  { id: '1', name: '设计系统', status: '进行中', owner: '林一' },
  { id: '2', name: '品牌站', status: '已完成', owner: '周舟' },
  { id: '3', name: '数据看板', status: '未开始', owner: '陈晨' },
];

const TABLE_COLUMNS: TableColumn[] = [
  { key: 'name', header: '项目' },
  { key: 'owner', header: '负责人' },
  {
    key: 'status',
    header: '状态',
    render: (row) => (
      <Tag tone={row.status === '已完成' ? 'success' : row.status === '进行中' ? 'info' : 'neutral'}>
        {String(row.status)}
      </Tag>
    ),
  },
  {
    key: 'action',
    header: '操作',
    align: 'end',
    render: (row) => (
      <Button variant="ghost" onClick={() => undefined}>
        查看 {String(row.name)}
      </Button>
    ),
  },
];

function SegmentedPreview() {
  const [value, setValue] = useState('list');

  return (
    <Segmented
      value={value}
      onChange={setValue}
      options={[
        { value: 'list', label: '列表' },
        { value: 'card', label: '卡片' },
        { value: 'compact', label: '紧凑', disabled: true },
      ]}
    />
  );
}

function CollapsePreview() {
  const [openKeys, setOpenKeys] = useState<string[]>(['basic']);

  return (
    <Collapse openKeys={openKeys} onChange={setOpenKeys}>
      <CollapseItem value="basic" title="基础设置">
        <Text variant="body.sm" tone="secondary">
          项目名称、描述与默认可见范围。
        </Text>
      </CollapseItem>
      <CollapseItem value="advanced" title="高级设置">
        <Text variant="body.sm" tone="secondary">
          缓存策略、导出格式与回调地址。
        </Text>
      </CollapseItem>
    </Collapse>
  );
}

function TablePreview({ state }: { state: PreviewState }) {
  const loading = state.state === 'loading';
  const data = state.state === 'empty' ? [] : TABLE_ROWS;

  return (
    <Table
      columns={TABLE_COLUMNS}
      data={data}
      rowKey={(row) => String(row.id)}
      loading={loading}
    />
  );
}

function TreePreview({ state }: { state: PreviewState }) {
  const [expandedKeys, setExpandedKeys] = useState<string[]>(['design']);
  const [selectedKey, setSelectedKey] = useState<string | null>('tokens');

  return (
    <Tree
      label="模块目录"
      items={TREE_ITEMS}
      expandedKeys={expandedKeys}
      onExpandedChange={setExpandedKeys}
      selectedKey={state.disabled ? null : selectedKey}
      onSelect={setSelectedKey}
    />
  );
}

function CalendarPreview() {
  const [value, setValue] = useState<string | null>('2026-12-12');

  return <Calendar value={value} onSelect={setValue} />;
}

function ImagePreview() {
  return (
    <Image
      src="https://picsum.photos/seed/design-system/320/180"
      alt="示例配图"
      width={320}
      height={180}
      closeLabel="关闭预览"
    />
  );
}

function CarouselPreview() {
  const [index, setIndex] = useState(0);

  return (
    <Carousel
      label="示例轮播"
      prevLabel="上一张"
      nextLabel="下一张"
      activeIndex={index}
      onChange={setIndex}
      items={[
        <Card key="first">第一张</Card>,
        <Card key="second">第二张</Card>,
        <Card key="third">第三张</Card>,
      ]}
    />
  );
}

function QRCodePreview() {
  return <QRCode value="https://example.com/design-system" alt="扫码访问设计系统" />;
}

export default function DisplayPreview({ id, state }: { id: PreviewId; state: PreviewState }) {
  if (id === 'Calendar') {
    return <CalendarPreview />;
  }

  if (id === 'Image') {
    return <ImagePreview />;
  }

  if (id === 'Carousel') {
    return <CarouselPreview />;
  }

  if (id === 'QRCode') {
    return <QRCodePreview />;
  }

  if (id === 'Avatar') {
    return <Avatar name="林一" />;
  }

  if (id === 'Segmented') {
    return <SegmentedPreview />;
  }

  if (id === 'Table') {
    return <TablePreview state={state} />;
  }

  if (id === 'Descriptions') {
    return (
      <Descriptions
        items={[
          { label: '项目名称', value: '设计系统' },
          { label: '负责人', value: '林一' },
          { label: '创建时间', value: '2026-11-14' },
          { label: '可见范围', value: '仅团队成员' },
        ]}
      />
    );
  }

  if (id === 'Collapse' || id === 'CollapseItem') {
    return <CollapsePreview />;
  }

  if (id === 'Timeline') {
    return (
      <Timeline
        items={[
          {
            key: 'create',
            title: '创建项目',
            time: '10:24',
            description: '林一创建了项目并邀请两位成员。',
          },
          {
            key: 'update',
            title: '更新品牌色',
            time: '11:05',
            tone: 'info',
            description: '主色调整为品牌 500 档位。',
          },
          {
            key: 'archive',
            title: '归档旧版本',
            time: '14:30',
            tone: 'warning',
          },
        ]}
      />
    );
  }

  if (id === 'Tree') {
    return <TreePreview state={state} />;
  }

  if (id === 'Statistic') {
    return <Statistic label="本月新增组件" value={12} suffix="个" />;
  }

  return null;
}
