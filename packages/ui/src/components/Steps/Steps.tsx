import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import './Steps.css';

export type StepItem = {
  key: string;
  title: ReactNode;
  description?: ReactNode;
};

export type StepsProps = {
  items: StepItem[];
  current: number;
};

export function Steps({ items, current }: StepsProps) {
  return (
    <ol className="ds-steps">
      {items.map((item, index) => {
        const status = index < current ? 'complete' : index === current ? 'current' : 'upcoming';
        return (
          <li
            className="ds-steps__item"
            key={item.key}
            data-status={status}
            aria-current={status === 'current' ? 'step' : undefined}
          >
            <div className="ds-steps__head">
              <span className="ds-steps__marker" aria-hidden="true">
                {status === 'complete' ? <Icon name="check" /> : index + 1}
              </span>
              {index < items.length - 1 ? (
                <span className="ds-steps__line" aria-hidden="true" />
              ) : null}
            </div>
            <div className="ds-steps__body">
              <span className="ds-steps__title">{item.title}</span>
              {item.description != null ? (
                <span className="ds-steps__description">{item.description}</span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
