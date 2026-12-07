import './Skeleton.css';

export type SkeletonProps = {
  lines?: number;
  circle?: boolean;
};

/** 占位骨架：在内容到达前保持布局稳定，只表达结构，不表达真实文案。 */
export function Skeleton({ lines = 1, circle = false }: SkeletonProps) {
  if (circle) {
    return (
      <span className="ds-skeleton ds-skeleton--circle" aria-hidden="true">
        <span className="ds-skeleton__block" />
      </span>
    );
  }

  return (
    <span className="ds-skeleton" aria-hidden="true">
      {Array.from({ length: Math.max(1, lines) }, (_, index) => (
        <span key={index} className="ds-skeleton__block" />
      ))}
    </span>
  );
}
