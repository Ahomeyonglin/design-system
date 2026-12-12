import { useState } from 'react';
import { Button } from '@ahomeyonglin/ui/Button';
import { Card } from '@ahomeyonglin/ui/Card';
import { Col } from '@ahomeyonglin/ui/Col';
import { Content } from '@ahomeyonglin/ui/Content';
import { Divider } from '@ahomeyonglin/ui/Divider';
import { Footer } from '@ahomeyonglin/ui/Footer';
import { Header } from '@ahomeyonglin/ui/Header';
import { Layout } from '@ahomeyonglin/ui/Layout';
import { Row } from '@ahomeyonglin/ui/Row';
import { Sider } from '@ahomeyonglin/ui/Sider';
import { Space } from '@ahomeyonglin/ui/Space';
import { Text } from '@ahomeyonglin/ui/Text';
import type { PreviewId } from '../preview-registry';

function SpacePreview() {
  return (
    <Space>
      <Button variant="primary">保存</Button>
      <Button variant="secondary">取消</Button>
      <Button variant="ghost">重置</Button>
    </Space>
  );
}

function RowColPreview() {
  return (
    <Row gutter="md">
      <Col span={8}>
        <Card>8 列</Card>
      </Col>
      <Col span={8}>
        <Card>8 列</Card>
      </Col>
      <Col span={8}>
        <Card>8 列</Card>
      </Col>
    </Row>
  );
}

function ColOffsetPreview() {
  return (
    <Row gutter="md">
      <Col span={6}>
        <Card>6 列</Card>
      </Col>
      <Col span={6} offset={6}>
        <Card>偏移 6 列</Card>
      </Col>
    </Row>
  );
}

function AppShellPreview() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout>
      <Sider
        collapsed={collapsed}
        onCollapseChange={setCollapsed}
        collapsible
        collapseLabel={collapsed ? '展开侧栏' : '收起侧栏'}
      >
        <Text variant="body.sm" tone="secondary">
          侧栏导航区
        </Text>
      </Sider>
      <Layout>
        <Header>
          <Text variant="body.md">应用标题</Text>
        </Header>
        <Content>
          <Text variant="body.sm" tone="secondary">
            主内容区
          </Text>
        </Content>
        <Footer>
          <Text variant="body.sm" tone="secondary">
            底栏
          </Text>
        </Footer>
      </Layout>
    </Layout>
  );
}

export default function LayoutPreview({ id }: { id: PreviewId }) {
  if (id === 'Divider') {
    return <Divider>或</Divider>;
  }

  if (id === 'Space') {
    return <SpacePreview />;
  }

  if (id === 'Row') {
    return <RowColPreview />;
  }

  if (id === 'Col') {
    return <ColOffsetPreview />;
  }

  // Layout / Header / Sider / Content / Footer 共用应用外壳预览
  return <AppShellPreview />;
}
