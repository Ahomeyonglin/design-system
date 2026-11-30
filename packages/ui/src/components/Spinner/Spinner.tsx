import './Spinner.css';

export type SpinnerProps = {
  label?: string;
};

export function Spinner({ label = '加载中' }: SpinnerProps) {
  return (
    <span className="ds-spinner" role="status" aria-label={label}>
      <span className="ds-spinner__ring" aria-hidden="true" />
    </span>
  );
}
