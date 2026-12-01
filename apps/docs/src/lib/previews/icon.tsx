import { Icon, type IconName } from '@ahomeyonglin/ui/Icon';
import { Text } from '@ahomeyonglin/ui/Text';
import type { PreviewState } from '../preview-registry';

export default function IconPreview({ state }: { state: PreviewState }) {
  return (
    <Text as="p" variant="body.md">
      <Icon name={(state.variant ?? 'check') as IconName} label="已完成" /> 已保存
    </Text>
  );
}
