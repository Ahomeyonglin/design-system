import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FieldFrame } from '../../lib/field/FieldFrame.js';
import { FieldTrigger } from '../../lib/field/FieldTrigger.js';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useOverlay } from '../../lib/overlay/useOverlay.js';
import './Cascader.css';

export type CascaderOption = {
  value: string;
  label: ReactNode;
  children?: CascaderOption[];
};

export type CascaderProps = {
  label: string;
  placeholder: string;
  options: CascaderOption[];
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  error?: string;
  description?: string;
  required?: boolean;
  name?: string;
  id?: string;
};

function buildColumns(options: CascaderOption[], value: string[]): CascaderOption[][] {
  const columns: CascaderOption[][] = [options];
  value.forEach((key) => {
    const current = columns[columns.length - 1];
    const matched = current.find((option) => option.value === key);
    if (matched?.children?.length) {
      columns.push(matched.children);
    }
  });
  return columns;
}

function labelOf(options: CascaderOption[], path: string[]): string | null {
  const labels: string[] = [];
  let level = options;
  for (const key of path) {
    const matched = level.find((option) => option.value === key);
    if (!matched) {
      return labels.length > 0 ? labels.join(' / ') : null;
    }
    labels.push(typeof matched.label === 'string' ? matched.label : matched.value);
    level = matched.children ?? [];
  }
  return labels.length > 0 ? labels.join(' / ') : null;
}

export function Cascader({
  label,
  placeholder,
  options,
  value,
  onChange,
  disabled = false,
  error,
  description,
  required = false,
  name,
  id,
}: CascaderProps) {
  const [open, setOpen] = useState(false);
  const wasOpen = useRef(false);
  const overlay = useOverlay({ open, onOpenChange: setOpen });

  useEffect(() => {
    if (wasOpen.current && !open) {
      (overlay.refs.reference.current as HTMLElement | null)?.focus();
    }
    wasOpen.current = open;
  }, [open, overlay.refs.reference]);

  const columns = buildColumns(options, value);

  return (
    <FieldFrame
      label={label}
      description={description}
      error={error}
      required={required}
      id={id}
    >
      {({ id: controlId, describedBy, invalid }) => (
        <>
          <FieldTrigger
            id={controlId}
            display={labelOf(options, value)}
            placeholder={placeholder}
            icon="chevron-down"
            describedBy={describedBy}
            invalid={invalid}
            disabled={disabled}
            name={name}
            setReference={overlay.refs.setReference}
            referenceProps={overlay.getReferenceProps({
              'aria-haspopup': 'dialog',
              'aria-expanded': open,
            })}
          />
          {open ? (
            <OverlayPortal context={overlay.context} open={open} manageFocus={false}>
              <FloatingSurface
                className="ds-cascader__panel"
                floatingRef={overlay.refs.setFloating}
                floatingStyles={overlay.floatingStyles}
                floatingProps={overlay.getFloatingProps({
                  role: 'dialog',
                  'aria-label': label,
                })}
              >
                {columns.map((column, depth) => (
                  <div
                    key={`column-${depth}`}
                    className="ds-cascader__column"
                    role="listbox"
                    aria-label={label}
                  >
                    {column.map((option) => (
                      <button
                        key={`${depth}-${option.value}`}
                        className="ds-cascader__option"
                        type="button"
                        role="option"
                        aria-selected={value[depth] === option.value}
                        onClick={() => {
                          const next = [...value.slice(0, depth), option.value];
                          onChange(next);
                          if (!option.children?.length) {
                            setOpen(false);
                          }
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                ))}
              </FloatingSurface>
            </OverlayPortal>
          ) : null}
        </>
      )}
    </FieldFrame>
  );
}
