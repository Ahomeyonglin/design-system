import type { ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import './Carousel.css';

export type CarouselProps = {
  items: ReactNode[];
  activeIndex?: number;
  onChange?: (index: number) => void;
  label?: string;
  prevLabel: string;
  nextLabel: string;
};

/** 轮播：手动切换 + 指示点，受控 activeIndex，不做自动播放与循环。 */
export function Carousel({
  items,
  activeIndex = 0,
  onChange,
  label,
  prevLabel,
  nextLabel,
}: CarouselProps) {
  const current = Math.max(0, Math.min(activeIndex, items.length - 1));
  const canPrev = current > 0;
  const canNext = current < items.length - 1;

  return (
    <section className="ds-carousel" aria-roledescription="carousel" aria-label={label}>
      <div className="ds-carousel__viewport">
        {items.map((item, index) => (
          <div
            key={index}
            className="ds-carousel__slide"
            data-active={index === current || undefined}
            aria-hidden={index !== current}
            role="group"
            aria-roledescription="slide"
          >
            {item}
          </div>
        ))}
      </div>
      <div className="ds-carousel__controls">
        <button
          className="ds-carousel__nav"
          type="button"
          aria-label={prevLabel}
          disabled={!canPrev}
          onClick={() => {
            if (canPrev) {
              onChange?.(current - 1);
            }
          }}
        >
          <Icon name="chevron-left" />
        </button>
        <span className="ds-carousel__dots">
          {items.map((_, index) => (
            <button
              key={index}
              className="ds-carousel__dot"
              type="button"
              aria-label={String(index + 1)}
              aria-current={index === current ? 'true' : undefined}
              data-active={index === current || undefined}
              onClick={() => onChange?.(index)}
            />
          ))}
        </span>
        <button
          className="ds-carousel__nav"
          type="button"
          aria-label={nextLabel}
          disabled={!canNext}
          onClick={() => {
            if (canNext) {
              onChange?.(current + 1);
            }
          }}
        >
          <Icon name="chevron-right" />
        </button>
      </div>
    </section>
  );
}
