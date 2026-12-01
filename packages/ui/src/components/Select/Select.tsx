import {
  Children,
  Fragment,
  isValidElement,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon/Icon.js';
import { Tag } from '../Tag/Tag.js';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useOverlay } from '../../lib/overlay/useOverlay.js';
import './Select.css';

export type OptionProps = {
  value: string;
  disabled?: boolean;
  children: ReactNode;
};

/** 选项声明：不渲染 DOM，由 Select 读取 value 与文案。 */
export function Option(_props: OptionProps): null {
  return null;
}

export type SelectProps = {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  searchable?: boolean;
  placeholder?: string;
  disabled?: boolean;
  children: ReactNode;
};

type OptionRecord = {
  value: string;
  label: ReactNode;
  text: string;
  disabled: boolean;
};

function collectOptions(children: ReactNode): OptionRecord[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child)) {
      return [];
    }
    if (child.type === Fragment) {
      return collectOptions((child.props as { children?: ReactNode }).children);
    }
    if (child.type !== Option) {
      return [];
    }
    const { value, disabled = false, children: label } = child.props as OptionProps;
    return [
      {
        value,
        label,
        text: typeof label === 'string' ? label : value,
        disabled,
      },
    ];
  });
}

export function Select({
  value,
  onChange,
  multiple = false,
  searchable = false,
  placeholder,
  disabled = false,
  children,
}: SelectProps) {
  const listboxId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const options = collectOptions(children);
  const selected = multiple
    ? Array.isArray(value)
      ? value
      : []
    : typeof value === 'string' && value !== ''
      ? [value]
      : [];
  const selectedOptions = options.filter((option) => selected.includes(option.value));
  const selectedText = selectedOptions.map((option) => option.text).join('、');

  const overlay = useOverlay({
    open,
    onOpenChange: (next) => {
      setOpen(next);
      setQuery('');
    },
    matchReferenceWidth: true,
    offset: 4,
  });

  const keyword = searchable ? query.trim().toLowerCase() : '';
  const visibleOptions = keyword
    ? options.filter((option) => option.text.toLowerCase().includes(keyword))
    : options;
  const activeOption = visibleOptions[Math.min(activeIndex, visibleOptions.length - 1)];

  const updateSelection = (optionValue: string, checked: boolean) => {
    if (multiple) {
      onChange(
        checked
          ? [...selected, optionValue]
          : selected.filter((item) => item !== optionValue),
      );
      setQuery('');
      return;
    }
    if (checked) {
      onChange(optionValue);
      setOpen(false);
      setQuery('');
    }
  };

  const commit = (option: OptionRecord) => {
    if (option.disabled) {
      return;
    }
    updateSelection(option.value, multiple ? !selected.includes(option.value) : true);
  };

  const openWithActive = () => {
    const firstEnabled = options.findIndex((option) => !option.disabled);
    setActiveIndex(firstEnabled < 0 ? 0 : firstEnabled);
    setOpen(true);
  };

  const moveActive = (delta: number) => {
    if (visibleOptions.length === 0) {
      return;
    }
    let next = Math.min(activeIndex, visibleOptions.length - 1);
    for (let count = 0; count < visibleOptions.length; count += 1) {
      next = (next + delta + visibleOptions.length) % visibleOptions.length;
      if (!visibleOptions[next].disabled) {
        break;
      }
    }
    setActiveIndex(next);
  };

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    if (!searchable) {
      return;
    }
    setQuery(event.target.value);
    setActiveIndex(0);
    if (!open) {
      setOpen(true);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (open) {
        moveActive(1);
      } else {
        openWithActive();
      }
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (open) {
        moveActive(-1);
      } else {
        openWithActive();
      }
      return;
    }
    if (open && event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }
    if (open && event.key === 'End') {
      event.preventDefault();
      setActiveIndex(Math.max(visibleOptions.length - 1, 0));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (!open) {
        openWithActive();
      } else if (activeOption) {
        commit(activeOption);
      }
      return;
    }
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      setQuery('');
      return;
    }
    if (event.key === 'Backspace' && multiple && !searchable) {
      const last = selected[selected.length - 1];
      if (last !== undefined) {
        event.preventDefault();
        updateSelection(last, false);
      }
    }
  };

  const displayValue = multiple
    ? open
      ? query
      : ''
    : open && searchable
      ? query
      : selectedText;

  const referenceProps = overlay.getReferenceProps({
    role: 'combobox',
    'aria-expanded': open,
    'aria-controls': listboxId,
    'aria-haspopup': 'listbox',
    'aria-autocomplete': searchable ? 'list' : undefined,
    'aria-activedescendant':
      open && activeOption ? `${listboxId}-option-${Math.min(activeIndex, visibleOptions.length - 1)}` : undefined,
    onChange: handleInput,
    onKeyDown: handleKeyDown,
  }) as InputHTMLAttributes<HTMLInputElement>;

  return (
    <div className="ds-select" data-disabled={disabled || undefined}>
      <div className="ds-select__control" data-multiple={multiple || undefined}>
        {multiple
          ? selectedOptions.map((option) => (
              <Tag
                key={option.value}
                closable
                onClose={() => updateSelection(option.value, false)}
              >
                {option.label}
              </Tag>
            ))
          : null}
        <input
          {...referenceProps}
          ref={overlay.refs.setReference}
          className="ds-select__input"
          value={displayValue}
          readOnly={!searchable}
          disabled={disabled}
          placeholder={selected.length === 0 ? placeholder : undefined}
        />
        <span className="ds-select__indicator" aria-hidden="true">
          <Icon name="chevron-down" />
        </span>
      </div>
      {open ? (
        <OverlayPortal context={overlay.context} open={open}>
          <FloatingSurface
            className="ds-select__listbox"
            floatingRef={overlay.refs.setFloating}
            floatingStyles={overlay.floatingStyles}
            floatingProps={overlay.getFloatingProps({
              id: listboxId,
              role: 'listbox',
              'aria-multiselectable': multiple || undefined,
            })}
          >
            {visibleOptions.map((option, index) => {
              const isSelected = selected.includes(option.value);
              return (
                <div
                  key={option.value}
                  id={`${listboxId}-option-${index}`}
                  className="ds-select__option"
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  data-active={index === activeIndex || undefined}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => commit(option)}
                >
                  <span className="ds-select__option-label">{option.label}</span>
                  {isSelected ? <Icon name="check" /> : null}
                </div>
              );
            })}
          </FloatingSurface>
        </OverlayPortal>
      ) : null}
    </div>
  );
}
