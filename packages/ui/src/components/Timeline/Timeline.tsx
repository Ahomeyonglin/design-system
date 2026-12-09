import type { ReactNode } from 'react';
import './Timeline.css';

export type TimelineTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export type TimelineItem = {
  key: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  tone?: TimelineTone;
};

export type TimelineProps = {
  items: TimelineItem[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="ds-timeline">
      {items.map((item) => (
        <li className="ds-timeline__item" key={item.key} data-tone={item.tone ?? 'neutral'}>
          <span className="ds-timeline__rail" aria-hidden="true">
            <span className="ds-timeline__dot" />
            <span className="ds-timeline__line" />
          </span>
          <div className="ds-timeline__body">
            <div className="ds-timeline__header">
              <span className="ds-timeline__title">{item.title}</span>
              {item.time != null ? <span className="ds-timeline__time">{item.time}</span> : null}
            </div>
            {item.description != null ? (
              <span className="ds-timeline__description">{item.description}</span>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
