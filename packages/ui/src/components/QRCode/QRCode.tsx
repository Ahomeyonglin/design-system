import { useEffect, useState } from 'react';
import qrcode from 'qrcode';
import './QRCode.css';

export type QRCodeErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type QRCodeProps = {
  value: string;
  size?: number;
  errorCorrectionLevel?: QRCodeErrorCorrectionLevel;
  alt?: string;
};

/** 二维码：用 headless 库 qrcode 生成，size 为图形边长。 */
export function QRCode({ value, size = 128, errorCorrectionLevel = 'M', alt }: QRCodeProps) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    qrcode
      .toDataURL(value, { errorCorrectionLevel, width: size, margin: 1 })
      .then((url) => {
        if (!cancelled) {
          setDataUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDataUrl('');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [value, errorCorrectionLevel, size]);

  return (
    <span className="ds-qrcode">
      {dataUrl ? (
        <img className="ds-qrcode__img" src={dataUrl} width={size} height={size} alt={alt} />
      ) : null}
    </span>
  );
}
