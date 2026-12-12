import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { FieldFrame } from '../../lib/field/FieldFrame.js';
import { FieldTrigger } from '../../lib/field/FieldTrigger.js';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useOverlay } from '../../lib/overlay/useOverlay.js';
import { formatTime, parseTime } from '../../lib/date/date.js';
import './TimePicker.css';

export type TimePickerProps = {
  label: string;
  placeholder: string;
  value: string | null;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
  description?: string;
  required?: boolean;
  name?: string;
  id?: string;
};

const HOURS = Array.from({ length: 24 }, (_, index) => index);
const MINUTES = Array.from({ length: 60 }, (_, index) => index);

export function TimePicker({
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
  error,
  description,
  required = false,
  name,
  id,
}: TimePickerProps) {
  const parsed = parseTime(value);
  const [open, setOpen] = useState(false);
  const [draftHour, setDraftHour] = useState(parsed?.hours ?? 0);
  const hourRefs = useRef(new Map<number, HTMLButtonElement>());
  const minuteRefs = useRef(new Map<number, HTMLButtonElement>());
  const wasOpen = useRef(false);
  const hourFocus = parsed?.hours ?? draftHour;
  const minuteFocus = parsed?.minutes ?? 0;

  const overlay = useOverlay({
    open,
    onOpenChange: (next) => {
      if (next) {
        setDraftHour(parsed?.hours ?? 0);
      }
      setOpen(next);
    },
  });

  useEffect(() => {
    if (!open) {
      return;
    }
    const node = hourRefs.current.get(hourFocus);
    node?.focus();
    node?.scrollIntoView({ block: 'nearest' });
  }, [open, hourFocus]);

  useEffect(() => {
    if (wasOpen.current && !open) {
      (overlay.refs.reference.current as HTMLElement | null)?.focus();
    }
    wasOpen.current = open;
  }, [open, overlay.refs.reference]);

  const moveInColumn = (
    event: KeyboardEvent<HTMLElement>,
    current: number,
    total: number,
    focus: (next: number) => void,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      focus((current + delta + total) % total);
      return true;
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      focus(event.key === 'Home' ? 0 : total - 1);
      return true;
    }
    return false;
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
            display={parsed ? formatTime(parsed.hours, parsed.minutes) : null}
            placeholder={placeholder}
            icon="clock"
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
                className="ds-time-picker__panel"
                floatingRef={overlay.refs.setFloating}
                floatingStyles={overlay.floatingStyles}
                floatingProps={overlay.getFloatingProps({
                  role: 'dialog',
                  'aria-label': label,
                })}
              >
                <div
                  className="ds-time-picker__column"
                  role="listbox"
                  aria-label={label}
                  tabIndex={-1}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      onChange(formatTime(draftHour, parsed?.minutes ?? 0));
                      setOpen(false);
                    }
                  }}
                >
                  {HOURS.map((hour) => (
                    <button
                      key={`hour-${hour}`}
                      ref={(node) => {
                        if (node) {
                          hourRefs.current.set(hour, node);
                        } else {
                          hourRefs.current.delete(hour);
                        }
                      }}
                      className="ds-time-picker__option"
                      type="button"
                      role="option"
                      tabIndex={hour === hourFocus ? 0 : -1}
                      aria-selected={hour === (parsed?.hours ?? draftHour)}
                      onClick={() => setDraftHour(hour)}
                      onKeyDown={(event) => {
                        moveInColumn(event, hourFocus, HOURS.length, (next) => {
                          setDraftHour(next);
                          hourRefs.current.get(next)?.focus();
                        });
                      }}
                    >
                      {String(hour).padStart(2, '0')}
                    </button>
                  ))}
                </div>
                <div
                  className="ds-time-picker__column"
                  role="listbox"
                  aria-label={label}
                  tabIndex={-1}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      onChange(formatTime(draftHour, minuteFocus));
                      setOpen(false);
                    }
                  }}
                >
                  {MINUTES.map((minute) => (
                    <button
                      key={`minute-${minute}`}
                      ref={(node) => {
                        if (node) {
                          minuteRefs.current.set(minute, node);
                        } else {
                          minuteRefs.current.delete(minute);
                        }
                      }}
                      className="ds-time-picker__option"
                      type="button"
                      role="option"
                      tabIndex={minute === minuteFocus ? 0 : -1}
                      aria-selected={minute === (parsed?.minutes ?? 0)}
                      onClick={() => {
                        onChange(formatTime(draftHour, minute));
                        setOpen(false);
                      }}
                      onKeyDown={(event) => {
                        if (
                          moveInColumn(event, minuteFocus, MINUTES.length, (next) => {
                            minuteRefs.current.get(next)?.focus();
                          })
                        ) {
                          return;
                        }
                      }}
                    >
                      {String(minute).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </FloatingSurface>
            </OverlayPortal>
          ) : null}
        </>
      )}
    </FieldFrame>
  );
}
