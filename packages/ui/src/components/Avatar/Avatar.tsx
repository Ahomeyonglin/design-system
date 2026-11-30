import { useState } from 'react';
import './Avatar.css';

export type AvatarProps = {
  src?: string;
  alt?: string;
  name?: string;
};

function initialOf(name: string | undefined): string {
  const trimmed = name?.trim() ?? '';
  return trimmed === '' ? '' : Array.from(trimmed)[0].toUpperCase();
}

export function Avatar({ src, alt, name }: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const candidate = src && src !== '' ? src : undefined;
  const hasImage = candidate !== undefined && candidate !== failedSrc;
  const initial = initialOf(name);
  const accessibleName = alt && alt.trim() !== '' ? alt : name?.trim() ?? '';

  return (
    <span
      className="ds-avatar"
      role={!hasImage && accessibleName ? 'img' : undefined}
      aria-label={!hasImage ? accessibleName || undefined : undefined}
      aria-hidden={!hasImage && !accessibleName ? true : undefined}
    >
      {hasImage ? (
        <img
          className="ds-avatar__image"
          src={candidate}
          alt={accessibleName}
          onError={() => setFailedSrc(candidate)}
        />
      ) : initial !== '' ? (
        initial
      ) : null}
    </span>
  );
}
