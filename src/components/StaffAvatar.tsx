import { useEffect, useState } from 'react';

interface StaffAvatarProps {
  src?: string;
  alt?: string;
  initials: string;
  tone: 'primary' | 'accent';
  sizeClassName: string;
  dimension: number;
  textSizeClassName: string;
}

export function StaffAvatar({
  src,
  alt,
  initials,
  tone,
  sizeClassName,
  dimension,
  textSizeClassName,
}: StaffAvatarProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt ?? initials}
        width={dimension}
        height={dimension}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${sizeClassName} shrink-0 rounded-full border border-primary/10 bg-surface object-cover object-top shadow-soft`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex ${sizeClassName} shrink-0 items-center justify-center rounded-full ${textSizeClassName} font-extrabold tracking-tight shadow-soft ${
        tone === 'primary'
          ? 'bg-primary text-on-primary'
          : 'bg-accent text-on-accent'
      }`}
      style={{ fontFamily: 'var(--font-heading)' }}
    >
      {initials}
    </div>
  );
}
