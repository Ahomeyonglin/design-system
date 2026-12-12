import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { addDays, isSameDay, isSameMonth, startOfMonth, startOfWeek } from 'date-fns';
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
import './Calendar.css';

export type CalendarProps = {
  value?: string | null;
  onSelect?: (value: string) => void;
  month?: string;
  onMonthChange?: (month: string) => void;
  min?: string;
  max?: string;
};

const ARROW_DAYS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};

/** 常驻月视图日历：复用日期纯函数与月网格样式，选中日品牌色填充。 */
export function Calendar({ value, onSelect, month, onMonthChange, min, max }: CalendarProps) {
  const selected = parseISODate(value);
  const [internalMonth, setInternalMonth] = useState<Date>(() => selected ?? new Date());
  const currentMonth = month ? (parseISODate(`${month}-01`) ?? internalMonth) : internalMonth;
  const [focused, setFocused] = useState<Date>(() => selected ?? currentMonth);
  const dayRefs = useRef(new Map<string, HTMLButtonElement>());

  const minDate = parseISODate(min);
  const maxDate = parseISODate(max);
  const days = buildMonthGrid(currentMonth);
  const focusKey = formatISODate(focused);

  const changeMonth = (next: Date) => {
    if (month === undefined) {
      setInternalMonth(next);
    }
    onMonthChange?.(formatMonthLabel(next));
  };

  useEffect(() => {
    dayRefs.current.get(focusKey)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusKey]);

  const moveFocus = (next: Date) => {
    if (!isSameMonth(next, currentMonth)) {
      changeMonth(startOfMonth(next));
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
        onSelect?.(formatISODate(focused));
      }
    }
  };

  return (
    <div className="ds-calendar">
      <div className="ds-calendar__header">
        <button
          className="ds-calendar__nav"
          type="button"
          aria-label={formatMonthLabel(shiftMonth(currentMonth, -1))}
          onClick={() => changeMonth(shiftMonth(currentMonth, -1))}
        >
          <Icon name="chevron-left" />
        </button>
        <span className="ds-calendar__month">{formatMonthLabel(currentMonth)}</span>
        <button
          className="ds-calendar__nav"
          type="button"
          aria-label={formatMonthLabel(shiftMonth(currentMonth, 1))}
          onClick={() => changeMonth(shiftMonth(currentMonth, 1))}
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
          const outside = !isSameMonth(day, currentMonth);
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
              onClick={() => onSelect?.(key)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
