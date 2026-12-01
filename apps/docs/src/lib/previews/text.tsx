import { Text, type TextTone, type TextVariant } from '@ahomeyonglin/ui/Text';
import type { PreviewState } from '../preview-registry';

export default function TextPreview({ state }: { state: PreviewState }) {
  return (
    <Text
      as="p"
      variant={(state.variant ?? 'body.md') as TextVariant}
      tone={(state.tone ?? 'primary') as TextTone}
    >
      设计系统 Design System 0123
    </Text>
  );
}
