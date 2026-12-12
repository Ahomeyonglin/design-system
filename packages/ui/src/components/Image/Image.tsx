import { useId, useState } from 'react';
import { ModalSurface } from '../../lib/overlay/ModalSurface.js';
import { Icon } from '../Icon/Icon.js';
import './Image.css';

export type ImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  preview?: boolean;
  closeLabel: string;
};

/** 图片：preview 开启时点击放大为全屏预览，预览层复用模态底座。 */
export function Image({ src, alt, width, height, preview = true, closeLabel }: ImageProps) {
  const [open, setOpen] = useState(false);
  const altId = useId();

  const img = <img className="ds-image__img" src={src} alt={alt} width={width} height={height} />;

  if (!preview) {
    return img;
  }

  return (
    <>
      <button className="ds-image" type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {img}
      </button>
      {open ? (
        <ModalSurface
          open={open}
          onClose={() => setOpen(false)}
          labelledBy={altId}
          scrimClassName="ds-image__scrim"
          surfaceClassName="ds-image__surface"
        >
          <>
            <img className="ds-image__preview" src={src} alt={alt} id={altId} />
            <button
              className="ds-image__close"
              type="button"
              aria-label={closeLabel}
              onClick={() => setOpen(false)}
            >
              <Icon name="close" />
            </button>
          </>
        </ModalSurface>
      ) : null}
    </>
  );
}
