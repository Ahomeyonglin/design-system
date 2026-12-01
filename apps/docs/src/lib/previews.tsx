import { Suspense, lazy } from 'react';
import type { ComponentType } from 'react';
import { components } from './registry';
import { PREVIEW_IDS, type PreviewId, type PreviewState } from './preview-registry';

export type { PreviewState } from './preview-registry';
export { previewStates } from './preview-registry';

type PreviewComponent = ComponentType<{ id: PreviewId; state: PreviewState }>;

/**
 * 预览按分类懒加载：每个分类一个 chunk，详情页只加载当前组件所属分类。
 * 新增分类时在此登记，缺登记会在 docs test 中暴露（组件地图显示「暂无预览」）。
 */
const CATEGORY_PREVIEWS: Record<string, PreviewComponent> = {
  action: lazy(() => import('./previews/action')),
  container: lazy(() => import('./previews/container')),
  display: lazy(() => import('./previews/display')),
  feedback: lazy(() => import('./previews/feedback')),
  form: lazy(() => import('./previews/form')),
  icon: lazy(() => import('./previews/icon')),
  layout: lazy(() => import('./previews/layout')),
  marker: lazy(() => import('./previews/marker')),
  navigation: lazy(() => import('./previews/navigation')),
  text: lazy(() => import('./previews/text')),
};

export function hasPreview(id: string): boolean {
  return PREVIEW_IDS.includes(id as PreviewId);
}

export function ComponentPreview({ id, state = {} }: { id: string; state?: PreviewState }) {
  const previewId = id as PreviewId;
  const category = components.find((component) => component.id === previewId)?.category;
  const Preview = category ? CATEGORY_PREVIEWS[category] : undefined;

  if (!Preview) {
    return null;
  }

  return (
    <Suspense fallback={<span className="docs-muted">加载预览…</span>}>
      <Preview id={previewId} state={state} />
    </Suspense>
  );
}
