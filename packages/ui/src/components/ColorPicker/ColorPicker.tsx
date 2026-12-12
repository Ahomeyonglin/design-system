import { useState } from 'react';
import { DEFAULT_PRESET_COLORS } from '../../lib/color/palette.js';
import { FieldFrame } from '../../lib/field/FieldFrame.js';
import { FloatingSurface } from '../../lib/overlay/FloatingSurface.js';
import { OverlayPortal } from '../../lib/overlay/OverlayPortal.js';
import { useOverlay } from '../../lib/overlay/useOverlay.js';
import './ColorPicker.css';

export type ColorPickerProps = {
  label: string;
  value: string | null;
  onChange: (value: string) => void;
  presetColors?: string[];
  disabled?: boolean;
  name?: string;
  id?: string;
};

/** 颜色选择：触发器为色块 + hex 文本，浮层为预设色板。 */
export function ColorPicker({
  label,
  value,
  onChange,
  presetColors,
  disabled = false,
  name,
  id,
}: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const colors = presetColors ?? DEFAULT_PRESET_COLORS;

  const overlay = useOverlay({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-start',
  });

  return (
    <FieldFrame label={label} id={id}>
      {({ id: controlId, describedBy, invalid }) => (
        <>
          <button
            className="ds-color-picker__trigger"
            type="button"
            id={controlId}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            disabled={disabled}
            ref={overlay.refs.setReference}
            {...overlay.getReferenceProps()}
          >
            <span
              className="ds-color-picker__swatch"
              ref={(node) => {
                node?.style.setProperty('--ds-swatch', value ?? 'transparent');
              }}
            />
            <span className="ds-color-picker__value">{value ?? ''}</span>
          </button>
          {name ? <input type="hidden" name={name} value={value ?? ''} /> : null}
          {open ? (
            <OverlayPortal context={overlay.context} open={open} manageFocus={false}>
              <FloatingSurface
                className="ds-color-picker__panel"
                floatingRef={overlay.refs.setFloating}
                floatingStyles={overlay.floatingStyles}
                floatingProps={overlay.getFloatingProps({ role: 'dialog', 'aria-label': label })}
              >
                <div className="ds-color-picker__grid" role="listbox" aria-label={label}>
                  {colors.map((color) => (
                    <button
                      key={color}
                      className="ds-color-picker__option"
                      type="button"
                      role="option"
                      aria-selected={value === color}
                      aria-label={color}
                      onClick={() => {
                        onChange(color);
                        setOpen(false);
                      }}
                    >
                      <span
                        className="ds-color-picker__swatch"
                        ref={(node) => {
                          node?.style.setProperty('--ds-swatch', color);
                        }}
                      />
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
