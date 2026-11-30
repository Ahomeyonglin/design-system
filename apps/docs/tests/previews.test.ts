import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NO_PREVIEW, PREVIEW_IDS } from '../src/lib/preview-registry.ts';

const registryPath = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../../packages/ui/registry.json',
);

interface RegistryFile {
  components: { id: string }[];
}

const registry = JSON.parse(readFileSync(registryPath, 'utf8')) as RegistryFile;
const registryIds = registry.components.map((component) => component.id);

test('每个 registry 组件都有预览或登记在 NO_PREVIEW', () => {
  const missing = registryIds.filter(
    (id) => !PREVIEW_IDS.includes(id as (typeof PREVIEW_IDS)[number]) && !(id in NO_PREVIEW),
  );
  assert.deepEqual(missing, [], `缺预览且未登记原因：${missing.join(', ')}`);
});

test('PREVIEW_IDS 不含 registry 之外的组件', () => {
  const unknown = PREVIEW_IDS.filter((id) => !registryIds.includes(id));
  assert.deepEqual(unknown, [], `预览登记了不存在的组件：${unknown.join(', ')}`);
});

test('NO_PREVIEW 不含已删除组件，且原因非空', () => {
  const stale = Object.keys(NO_PREVIEW).filter((id) => !registryIds.includes(id));
  assert.deepEqual(stale, [], `NO_PREVIEW 残留已删除组件：${stale.join(', ')}`);

  const emptyReasons = Object.entries(NO_PREVIEW)
    .filter(([, reason]) => reason.trim() === '')
    .map(([id]) => id);
  assert.deepEqual(emptyReasons, [], `NO_PREVIEW 缺少原因：${emptyReasons.join(', ')}`);
});
