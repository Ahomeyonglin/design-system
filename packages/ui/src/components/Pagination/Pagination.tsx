import { Icon } from '../Icon/Icon.js';
import { buildPageItems } from '../../lib/pagination/build-page-items.js';
import './Pagination.css';

export type PaginationProps = {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  label: string;
  prevLabel: string;
  nextLabel: string;
  disabled?: boolean;
};

export function Pagination({
  page,
  pageCount,
  onChange,
  label,
  prevLabel,
  nextLabel,
  disabled = false,
}: PaginationProps) {
  const total = Math.max(1, Math.floor(pageCount));
  const current = Math.min(total, Math.max(1, Math.floor(page)));
  const items = buildPageItems(current, total);

  return (
    <nav className="ds-pagination" aria-label={label}>
      <button
        className="ds-pagination__step"
        type="button"
        aria-label={prevLabel}
        disabled={disabled || current <= 1}
        onClick={() => onChange(current - 1)}
      >
        <Icon name="chevron-left" />
      </button>
      <ul className="ds-pagination__list">
        {items.map((item, index) =>
          item.type === 'ellipsis' ? (
            <li className="ds-pagination__ellipsis" key={`ellipsis-${index}`} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item.page}>
              <button
                className="ds-pagination__page"
                type="button"
                aria-current={item.page === current ? 'page' : undefined}
                disabled={disabled}
                onClick={() => onChange(item.page)}
              >
                {item.page}
              </button>
            </li>
          ),
        )}
      </ul>
      <button
        className="ds-pagination__step"
        type="button"
        aria-label={nextLabel}
        disabled={disabled || current >= total}
        onClick={() => onChange(current + 1)}
      >
        <Icon name="chevron-right" />
      </button>
    </nav>
  );
}
