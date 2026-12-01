import { Button, type ButtonVariant } from '@ahomeyonglin/ui/Button';
import type { PreviewId, PreviewState } from '../preview-registry';

export default function ActionPreview({ state }: { id: PreviewId; state: PreviewState }) {
  return (
    <Button variant={(state.variant ?? 'primary') as ButtonVariant} disabled={state.disabled}>
      保存
    </Button>
  );
}
