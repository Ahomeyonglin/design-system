import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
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
