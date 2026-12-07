import type { CSSProperties } from 'react';
import type { Theme } from '../lib/support';
import {
  anchorOf,
  cssVar,
  elevationTokens,
  formatCubicBezier,
  formatDimension,
  getCombination,
  motionDurationTokens,
  motionEasingTokens,
  radiusTokens,
  sizeTokens,
  spaceGroups,
  zIndexTokens,
} from '../lib/tokens';
import { hrefFor } from '../lib/url-state';
import { TokenRow } from '../ui/TokenRow';
import './space.css';

interface SpacePageProps {
  theme: Theme;
  brand: string;
}

export default function SpacePage({ theme, brand }: SpacePageProps) {
  const combination = getCombination(theme, brand);
  const spacing = spaceGroups(combination);
  const radii = radiusTokens(combination);
  const sizes = sizeTokens(combination);
  const elevations = elevationTokens(combination);
  const zIndexes = zIndexTokens(combination);
  const durations = motionDurationTokens(combination);
  const easings = motionEasingTokens(combination);
  const baseLink = `${window.location.origin}${hrefFor('/space', { theme, brand })}`;
  const linkTo = (id: string) => `${baseLink}#${anchorOf(id)}`;

  return (
    <div className="space-page">
      <header className="docs-page-header">
        <div>
          <h1>间距、尺寸与动效</h1>
          <p className="docs-page-lead">
            间距按 inline / stack / inset 三组展示，圆角、控件尺寸、投影、层级与动效各自成组。示意尺寸与动画直接绑定 CSS 变量。
          </p>
        </div>
      </header>

      <section className="docs-section" aria-labelledby="space-groups">
        <h2 id="space-groups">间距</h2>
        <div className="space-page__groups">
          {spacing.map((group) => (
            <div key={group.key} className="docs-panel">
              <h3>{group.label}</h3>
              <ul className="token-list">
                {group.tokens.map((token) => (
                  <TokenRow
                    key={token.id}
                    id={token.id}
                    description={token.description}
                    detail={formatDimension(token.value)}
                    demo={
                      <span
                        className={`space-demo${group.key === 'inset' ? ' space-demo--inset' : ''}`}
                        style={{ '--space': `var(${cssVar(token.id)})` } as CSSProperties}
                      >
                        <i className="space-demo__block" />
                        <i className="space-demo__block" />
                      </span>
                    }
                    link={linkTo(token.id)}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section" aria-labelledby="radius">
        <h2 id="radius">圆角</h2>
        <div className="docs-panel">
          <ul className="token-list">
            {radii.map((token) => (
              <TokenRow
                key={token.id}
                id={token.id}
                description={token.description}
                detail={formatDimension(token.value)}
                demo={
                  <span
                    className="radius-demo"
                    style={{ '--radius': `var(${cssVar(token.id)})` } as CSSProperties}
                  />
                }
                link={linkTo(token.id)}
              />
            ))}
          </ul>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="size">
        <h2 id="size">尺寸</h2>
        <div className="docs-panel">
          <ul className="token-list">
            {sizes.map((token) => (
              <TokenRow
                key={token.id}
                id={token.id}
                description={token.description}
                detail={formatDimension(token.value)}
                demo={
                  <span
                    className="size-demo"
                    data-kind={
                      token.id === 'semantic.size.control' ||
                      token.id === 'semantic.size.indicator'
                        ? 'height'
                        : 'width'
                    }
                    style={{ '--size': `var(${cssVar(token.id)})` } as CSSProperties}
                  />
                }
                link={linkTo(token.id)}
              />
            ))}
          </ul>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="elevation">
        <h2 id="elevation">投影</h2>
        <div className="docs-panel">
          <ul className="token-list">
            {elevations.map((token) => (
              <TokenRow
                key={token.id}
                id={token.id}
                description={token.description}
                demo={
                  <span
                    className="elevation-demo"
                    style={{ '--elevation': `var(${cssVar(token.id)})` } as CSSProperties}
                  />
                }
                link={linkTo(token.id)}
              />
            ))}
          </ul>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="z-index">
        <h2 id="z-index">层级</h2>
        <div className="docs-panel">
          <p className="docs-muted">数值越大越靠上；只按语义选择，不在页面里手写数字。</p>
          <ul className="token-list">
            {zIndexes.map((token) => (
              <TokenRow
                key={token.id}
                id={token.id}
                description={token.description}
                detail={String(token.value)}
                link={linkTo(token.id)}
              />
            ))}
          </ul>
        </div>
      </section>

      <section className="docs-section" aria-labelledby="motion">
        <h2 id="motion">动效</h2>
        <div className="space-page__groups">
          <div className="docs-panel">
            <h3>时长</h3>
            <ul className="token-list">
              {durations.map((token) => (
                <TokenRow
                  key={token.id}
                  id={token.id}
                  description={token.description}
                  detail={formatDimension(token.value)}
                  demo={
                    <span
                      className="motion-demo"
                      style={{ '--duration': `var(${cssVar(token.id)})` } as CSSProperties}
                    >
                      <i className="motion-demo__dot" />
                    </span>
                  }
                  link={linkTo(token.id)}
                />
              ))}
            </ul>
          </div>

          <div className="docs-panel">
            <h3>缓动</h3>
            <ul className="token-list">
              {easings.map((token) => (
                <TokenRow
                  key={token.id}
                  id={token.id}
                  description={token.description}
                  detail={formatCubicBezier(token.value)}
                  demo={
                    <span
                      className="motion-demo"
                      style={{ '--easing': `var(${cssVar(token.id)})` } as CSSProperties}
                    >
                      <i className="motion-demo__dot" />
                    </span>
                  }
                  link={linkTo(token.id)}
                />
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
