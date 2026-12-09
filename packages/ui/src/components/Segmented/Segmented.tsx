import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import './Segmented.css';

export type SegmentedOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type SegmentedProps = {
  value: string;
  onChange: (value: string) => void;
  options: SegmentedOption[];
};

export function Segmented({ value, onChange, options }: SegmentedProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const focusableValue = options.some((option) => option.value === value && !option.disabled)
    ? value
    : options.find((option) => !option.disabled)?.value;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (!keys.includes(event.key)) {
      return;
    }
    const nodes = Array.from(
      groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)') ?? [],
    );
    if (nodes.length === 0) {
      return;
    }
    const activeIndex = nodes.findIndex((node) => node === document.activeElement);
    let nextIndex: number;
    if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = nodes.length - 1;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = activeIndex <= 0 ? nodes.length - 1 : activeIndex - 1;
    } else {
      nextIndex = activeIndex < 0 || activeIndex === nodes.length - 1 ? 0 : activeIndex + 1;
    }
    event.preventDefault();
    const next = nodes[nextIndex];
    next.focus();
    const nextValue = next.dataset.value;
    if (nextValue !== undefined) {
      onChange(nextValue);
    }
  };

  return (
    <div className="ds-segmented" role="radiogroup" ref={groupRef} onKeyDown={handleKeyDown}>
      {options.map((option) => (
        <button
          key={option.value}
          className="ds-segmented__item"
          type="button"
          role="radio"
          data-value={option.value}
          aria-checked={option.value === value}
          tabIndex={option.value === focusableValue ? 0 : -1}
          disabled={option.disabled}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
