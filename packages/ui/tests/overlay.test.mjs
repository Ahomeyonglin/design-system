import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8'));

test('浮层底座：@floating-ui/react 版本精确锁定', () => {
  const version = pkg.dependencies?.['@floating-ui/react'];
  assert.ok(version, '缺少 @floating-ui/react 依赖');
  assert.match(version, /^\d+\.\d+\.\d+$/, `版本必须精确，当前为 ${version}`);
});

test('浮层底座：react-dom 声明为 peer', () => {
  assert.ok(pkg.peerDependencies?.['react-dom'], '缺少 react-dom peer 依赖');
});

test('浮层底座：lib 三件齐全且不进入 registry', () => {
  for (const file of ['useOverlay.ts', 'OverlayPortal.tsx', 'useScrollLock.ts']) {
    assert.ok(existsSync(join(pkgRoot, 'src/lib/overlay', file)), `缺少 ${file}`);
  }

  const registry = JSON.parse(readFileSync(join(pkgRoot, 'registry.json'), 'utf8'));
  const ids = registry.components.map((component) => component.id);
  assert.equal(ids.includes('Overlay'), false);
  assert.equal(ids.includes('OverlayPortal'), false);
});

test('浮层底座：ModalSurface 存在且组件不直接引用 Floating UI', () => {
  assert.ok(
    existsSync(join(pkgRoot, 'src/lib/overlay/ModalSurface.tsx')),
    '缺少 ModalSurface',
  );

  const componentsDir = join(pkgRoot, 'src/components');
  const offenders = readdirSync(componentsDir, { recursive: true })
    .map((file) => String(file))
    .filter((file) => file.endsWith('.tsx'))
    .filter((file) =>
      readFileSync(join(componentsDir, file), 'utf8').includes('@floating-ui/react'),
    );

  assert.deepEqual(offenders, [], `组件内直接引用 Floating UI：${offenders.join(', ')}`);
});

test('全局提示底座：队列与计时逻辑在 src/lib/notice', () => {
  for (const file of ['queue.ts', 'useNoticeQueue.ts']) {
    assert.ok(existsSync(join(pkgRoot, 'src/lib/notice', file)), `缺少 ${file}`);
  }
});

