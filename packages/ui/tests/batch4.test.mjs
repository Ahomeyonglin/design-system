import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const componentsDir = join(root, 'src/components');
const registry = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8'));

const BATCH4 = [
  'Breadcrumb',
  'Collapse',
  'CollapseItem',
  'Descriptions',
  'Pagination',
  'Segmented',
  'Statistic',
  'Steps',
  'Tab',
  'Table',
  'Tabs',
  'Timeline',
];

test('批次 4 组件均已登记到 registry', () => {
  const ids = registry.components.map((component) => component.id);
  const missing = BATCH4.filter((id) => !ids.includes(id));
  assert.deepEqual(missing, [], `registry 缺少：${missing.join(', ')}`);
});

test('批次 4 组件目录只包含三件套', () => {
  const wrong = BATCH4.flatMap((id) => {
    const files = readdirSync(join(componentsDir, id)).sort();
    const expected = [`${id}.css`, `${id}.tsx`, 'component.meta.json'].sort();
    return files.join(',') === expected.join(',') ? [] : [`${id}: ${files.join(', ')}`];
  });
  assert.deepEqual(wrong, [], `目录文件不符合三件套：${wrong.join('；')}`);
});

test('批次 4 组件均声明 meta v2 三段说明', () => {
  const wrong = BATCH4.flatMap((id) => {
    const meta = JSON.parse(readFileSync(join(componentsDir, id, 'component.meta.json'), 'utf8'));
    const problems = [];
    if (meta.schemaVersion !== 2) problems.push('schemaVersion');
    if (!Array.isArray(meta.whenToUse) || meta.whenToUse.length === 0) problems.push('whenToUse');
    if (!Array.isArray(meta.whenNotToUse)) problems.push('whenNotToUse');
    if (!Array.isArray(meta.related)) problems.push('related');
    return problems.length > 0 ? [`${id}: ${problems.join('、')}`] : [];
  });
  assert.deepEqual(wrong, [], `meta 不完整：${wrong.join('；')}`);
});
