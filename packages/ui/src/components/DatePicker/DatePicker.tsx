import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { addDays, isSameDay, isSameMonth, startOfMonth, startOfWeek } from 'date-fns';
import { FieldFrame } from '../../lib/field/FieldFrame.js';
import { FieldTrigger } from '../../lib/field/FieldTrigger.js';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useOverlay } from '../../lib/overlay/useOverlay.js';
import { Icon } from '../Icon/Icon.js';
import {
  buildMonthGrid,
  formatISODate,
  formatMonthLabel,
  isWithinBounds,
  parseISODate,
  shiftMonth,
  weekdayLabels,
} from '../../lib/date/date.js';
import '../../lib/date/calendar.css';
import './DatePicker.css';

export type DatePickerProps = {
  label: string;
  placeholder: string;
  value: string | null;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  error?: string;
  description?: string;
  required?: boolean;
  name?: string;
  id?: string;
};

const ARROW_DAYS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};

export function DatePicker({
  label,
  placeholder,
  value,
  onChange,
  min,
  max,
  disabled = false,
  error,
  description,
  required = false,
  name,
  id,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const selected = parseISODate(value);
  const [month, setMonth] = useState<Date>(() => selected ?? new Date());
  const [focused, setFocused] = useState<Date>(() => selected ?? new Date());
  const dayRefs = useRef(new Map<string, HTMLButtonElement>());
  const wasOpen = useRef(false);

  const overlay = useOverlay({
    open,
    onOpenChange: (next) => {
      if (next) {
        setMonth(selected ?? new Date());
        setFocused(selected ?? new Date());
      }
      setOpen(next);
    },
  });

  const minDate = parseISODate(min);
  const maxDate = parseISODate(max);
  const days = buildMonthGrid(month);
  const focusKey = formatISODate(focused);

  useEffect(() => {
    if (open) {
      dayRefs.current.get(focusKey)?.focus();
    }
  }, [open, focusKey]);

  useEffect(() => {
    if (wasOpen.current && !open) {
      (overlay.refs.reference.current as HTMLElement | null)?.focus();
    }
    wasOpen.current = open;
  }, [open, overlay.refs.reference]);

  const moveFocus = (next: Date) => {
    if (!isSameMonth(next, month)) {
      setMonth(startOfMonth(next));
    }
    setFocused(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const delta = ARROW_DAYS[event.key];
    if (delta !== undefined) {
      event.preventDefault();
      moveFocus(addDays(focused, delta));
      return;
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const weekStart = startOfWeek(focused, { weekStartsOn: 1 });
      moveFocus(event.key === 'Home' ? weekStart : addDays(weekStart, 6));
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (isWithinBounds(focused, minDate, maxDate)) {
        onChange(formatISODate(focused));
        setOpen(false);
      }
    }
  };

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
            display={selected ? formatISODate(selected) : null}
            placeholder={placeholder}
            icon="calendar"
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
                className="ds-calendar__panel"
                floatingRef={overlay.refs.setFloating}
                floatingStyles={overlay.floatingStyles}
                floatingProps={overlay.getFloatingProps({
                  role: 'dialog',
                  'aria-label': label,
                })}
              >
                <div className="ds-calendar__header">
                  <button
                    className="ds-calendar__nav"
                    type="button"
                    aria-label={formatMonthLabel(shiftMonth(month, -1))}
                    onClick={() => setMonth(shiftMonth(month, -1))}
                  >
                    <Icon name="chevron-left" />
                  </button>
                  <span className="ds-calendar__month">{formatMonthLabel(month)}</span>
                  <button
                    className="ds-calendar__nav"
                    type="button"
                    aria-label={formatMonthLabel(shiftMonth(month, 1))}
                    onClick={() => setMonth(shiftMonth(month, 1))}
                  >
                    <Icon name="chevron-right" />
                  </button>
                </div>
                <div className="ds-calendar__weekdays" aria-hidden="true">
                  {weekdayLabels().map((weekday, index) => (
                    <span key={`${weekday}-${index}`} className="ds-calendar__weekday">
                      {weekday}
                    </span>
                  ))}
                </div>
                <div
                  className="ds-calendar__grid"
                  role="grid"
                  onKeyDown={handleKeyDown}
                >
                  {days.map((day) => {
                    const key = formatISODate(day);
                    const outside = !isSameMonth(day, month);
                    const within = isWithinBounds(day, minDate, maxDate);
                    return (
                      <button
                        key={key}
                        ref={(node) => {
                          if (node) {
                            dayRefs.current.set(key, node);
                          } else {
                            dayRefs.current.delete(key);
                          }
                        }}
                        className="ds-calendar__day"
                        type="button"
                        role="gridcell"
                        tabIndex={key === focusKey ? 0 : -1}
                        data-outside={outside || undefined}
                        aria-label={key}
                        aria-selected={selected ? isSameDay(day, selected) : false}
                        disabled={!within}
                        onClick={() => {
                          onChange(key);
                          setOpen(false);
                        }}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </FloatingSurface>
            </OverlayPortal>
          ) : null}
        </>
      )}
    </FieldFrame>
  );
}
