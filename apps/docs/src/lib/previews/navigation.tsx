import { Link } from '@ahomeyonglin/ui/Link';
import { Text } from '@ahomeyonglin/ui/Text';

export default function NavigationPreview() {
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
