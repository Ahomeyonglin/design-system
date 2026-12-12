import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { addDays, isSameMonth, startOfMonth, startOfWeek } from 'date-fns';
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
  inRange,
  isWithinBounds,
  normalizeRange,
  parseISODate,
  shiftMonth,
  weekdayLabels,
} from '../../lib/date/date.js';
import '../../lib/date/calendar.css';
import './DateRangePicker.css';

export type DateRange = {
  start: string | null;
  end: string | null;
};

export type DateRangePickerProps = {
  label: string;
  placeholder: string;
  value: DateRange;
  onChange: (value: DateRange) => void;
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

export function DateRangePicker({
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
}: DateRangePickerProps) {
  const valueStart = parseISODate(value.start);
  const valueEnd = parseISODate(value.end);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<Date | null>(valueStart);
  const [month, setMonth] = useState<Date>(() => valueStart ?? new Date());
  const [focused, setFocused] = useState<Date>(() => valueStart ?? new Date());
  const dayRefs = useRef(new Map<string, HTMLButtonElement>());
  const wasOpen = useRef(false);

  const overlay = useOverlay({
    open,
    onOpenChange: (next) => {
      if (next) {
        setPending(valueStart);
        setMonth(valueStart ?? new Date());
        setFocused(valueStart ?? new Date());
      } else {
        setPending(valueStart);
      }
      setOpen(next);
    },
  });

  const minDate = parseISODate(min);
  const maxDate = parseISODate(max);
  const days = buildMonthGrid(month);
  const focusKey = formatISODate(focused);
  const rangeStart = pending ?? valueStart;

  const display =
    value.start && value.end
      ? `${value.start} – ${value.end}`
      : rangeStart
        ? formatISODate(rangeStart)
        : null;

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

  const choose = (day: Date) => {
    if (!pending || (pending && valueEnd)) {
      setPending(day);
      return;
    }
    const range = normalizeRange(pending, day);
    onChange({ start: formatISODate(range.start), end: formatISODate(range.end) });
    setOpen(false);
  };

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
        choose(focused);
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
            display={display}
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
                <div className="ds-calendar__grid" role="grid" onKeyDown={handleKeyDown}>
                  {days.map((day) => {
                    const key = formatISODate(day);
                    const outside = !isSameMonth(day, month);
                    const within = isWithinBounds(day, minDate, maxDate);
                    const endpoint =
                      (rangeStart && key === formatISODate(rangeStart)) ||
                      (valueEnd && key === formatISODate(valueEnd));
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
                        data-in-range={
                          inRange(day, rangeStart, valueEnd ?? null) && !endpoint
                            ? true
                            : undefined
                        }
                        aria-label={key}
                        aria-selected={endpoint ? true : false}
                        disabled={!within}
                        onClick={() => choose(day)}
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
