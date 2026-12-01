import { Card } from '@ahomeyonglin/ui/Card';
import { Text } from '@ahomeyonglin/ui/Text';

export default function ContainerPreview() {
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
