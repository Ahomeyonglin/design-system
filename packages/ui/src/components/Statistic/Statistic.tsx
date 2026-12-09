import type { ReactNode } from 'react';
import './Statistic.css';

export type StatisticProps = {
  label: ReactNode;
  value: string | number;
  prefix?: ReactNode;
  suffix?: ReactNode;
};

export function Statistic({ label, value, prefix, suffix }: StatisticProps) {
  return (
    <div className="ds-statistic">
      <span className="ds-statistic__label">{label}</span>
      <span className="ds-statistic__value">
        {prefix != null ? <span className="ds-statistic__affix">{prefix}</span> : null}
        <span className="ds-statistic__number">{String(value)}</span>
        {suffix != null ? <span className="ds-statistic__affix">{suffix}</span> : null}
      </span>
    </div>
  );
}
