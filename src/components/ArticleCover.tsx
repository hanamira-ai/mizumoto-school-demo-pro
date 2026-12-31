import { useEffect, useState } from 'react';
import type { ArticleCategory, ArticleCoverData } from '../data/articles';

interface ArticleCoverProps {
  category: ArticleCategory;
  cover?: ArticleCoverData;
  variant?: 'card' | 'banner';
}

export function ArticleCover({
  category,
  cover,
  variant = 'card',
}: ArticleCoverProps) {
  const [hasError, setHasError] = useState(false);
  const src = cover ? (variant === 'banner' ? cover.full : cover.thumb) : undefined;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (src && cover && !hasError) {
    const isBanner = variant === 'banner';
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
        <img
          src={src}
          alt={cover.alt}
          width={isBanner ? 1200 : 640}
          height={isBanner ? 675 : 360}
          loading={isBanner ? 'eager' : 'lazy'}
          fetchPriority={isBanner ? 'high' : undefined}
          decoding={isBanner ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const aspectClass =
    variant === 'banner' ? 'aspect-[16/7] sm:aspect-[21/8]' : 'aspect-[16/9]';

  if (category === 'Tips Belajar') {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden bg-primary ${aspectClass}`}
      >
        <svg
          viewBox="0 0 400 225"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          focusable="false"
        >
          <rect width="400" height="225" className="fill-primary" />
          <circle cx="340" cy="40" r="105" className="fill-accent/25" />
          <circle cx="340" cy="40" r="65" className="fill-on-primary/10" />
          <g className="stroke-on-primary/15" strokeWidth="2">
            <line x1="36" y1="68" x2="210" y2="68" />
            <line x1="36" y1="92" x2="180" y2="92" />
            <line x1="36" y1="116" x2="195" y2="116" />
            <line x1="36" y1="140" x2="145" y2="140" />
          </g>
          <path
            d="M270 74 L316 74 L316 154 L293 136 L270 154 Z"
            className="fill-accent"
          />
          <circle cx="64" cy="162" r="7" className="fill-surface/35" />
          <circle cx="88" cy="162" r="4" className="fill-accent/80" />
        </svg>
      </div>
    );
  }

  if (category === 'Kegiatan') {
    return (
      <div
        aria-hidden="true"
        className={`relative w-full overflow-hidden bg-accent ${aspectClass}`}
      >
        <svg
          viewBox="0 0 400 225"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          focusable="false"
        >
          <rect width="400" height="225" className="fill-accent" />
          <polygon points="0,225 185,0 265,0 80,225" className="fill-primary/25" />
          <polygon points="150,225 335,0 400,0 245,225" className="fill-on-accent/10" />
          <circle cx="92" cy="86" r="38" className="fill-surface/90" />
          <circle cx="92" cy="86" r="18" className="fill-primary" />
          <rect
            x="266"
            y="112"
            width="64"
            height="64"
            rx="12"
            transform="rotate(45 298 144)"
            className="fill-primary/80"
          />
          <circle cx="298" cy="144" r="10" className="fill-surface" />
          <g className="fill-surface/75">
            <circle cx="348" cy="46" r="5" />
            <circle cx="366" cy="46" r="5" />
            <circle cx="348" cy="64" r="5" />
            <circle cx="366" cy="64" r="5" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden bg-surface ${aspectClass}`}
    >
      <svg
        viewBox="0 0 400 225"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        focusable="false"
      >
        <rect width="400" height="225" className="fill-surface" />
        <path
          d="M44 225 V118 C44 68 84 36 130 36 C176 36 216 68 216 118 V225 Z"
          className="fill-primary/12"
        />
        <path
          d="M78 225 V130 C78 96 101 74 130 74 C159 74 182 96 182 130 V225 Z"
          className="fill-primary/20"
        />
        <rect x="244" y="42" width="112" height="183" rx="8" className="fill-primary" />
        <g className="fill-surface/90">
          <rect x="264" y="66" width="28" height="36" rx="4" />
          <rect x="308" y="66" width="28" height="36" rx="4" />
          <rect x="264" y="118" width="28" height="36" rx="4" />
          <rect x="308" y="118" width="28" height="36" rx="4" />
        </g>
        <rect x="264" y="172" width="72" height="12" rx="6" className="fill-accent" />
        <circle cx="130" cy="148" r="14" className="fill-accent" />
      </svg>
    </div>
  );
}
