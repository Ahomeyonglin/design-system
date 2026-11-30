import type { ReactNode } from 'react';
import './Badge.css';

export type BadgeVariant = 'count' | 'dot';

export type BadgeProps =
  | {
      variant?: 'count';
      count: number;
      maxCount?: number;
      label?: string;
      children?: ReactNode;
    }
  | {
      variant: 'dot';
      label?: string;
      children?: ReactNode;
    };

function formatCount(count: number, maxCount: number): string {
  return count > maxCount ? `${maxCount}+` : String(count);
}

export function Badge(props: BadgeProps) {
  const { label, children } = props;
  const attached = children !== undefined;
  const markerLabel = label && label.trim() !== '' ? label : undefined;

  return (
    <span className={`ds-badge${attached ? ' ds-badge--attached' : ''}`}>
      {children}
      {props.variant === 'dot' ? (
        <span
          className="ds-badge__marker ds-badge__marker--dot"
          role={markerLabel ? 'img' : undefined}
          aria-label={markerLabel}
          aria-hidden={markerLabel ? undefined : true}
        />
      ) : (
        <span className="ds-badge__marker" role={markerLabel ? 'img' : undefined} aria-label={markerLabel}>
          {formatCount(props.count, props.maxCount ?? 99)}
        </span>
      )}
    </span>
  );
}
