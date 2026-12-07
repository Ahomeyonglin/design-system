import './Progress.css';

export type ProgressTone = 'brand' | 'success' | 'warning' | 'danger';

export type ProgressProps = {
  value?: number;
  tone?: ProgressTone;
  label?: string;
};

/** 线形进度：有 value 显示百分比，无 value 显示不确定动画。 */
export function Progress({ value, tone = 'brand', label }: ProgressProps) {
  const percent =
    typeof value === 'number' && Number.isFinite(value)
      ? Math.min(100, Math.max(0, value))
      : null;

  if (percent === null) {
    return (
      <div className="ds-progress" data-tone={tone} data-indeterminate>
        <span className="ds-progress__bar" role="progressbar" aria-label={label} />
      </div>
    );
  }

  return (
    <div className="ds-progress" data-tone={tone}>
      <span
        className="ds-progress__bar"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        ref={(node) => {
          node?.style.setProperty('--ds-progress-value', `${percent}%`);
        }}
      />
    </div>
  );
}
