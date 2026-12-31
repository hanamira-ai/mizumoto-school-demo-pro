import { useEffect, useRef, useState } from 'react';
import { GALERI_PAGE, type GalleryItem } from '../data/content';
import { ImagePlaceholderIcon } from './Icons';

interface GalleryImageProps {
  item: GalleryItem;
  loading?: 'lazy' | 'eager';
  variant?: 'card' | 'lightbox';
}

export function GalleryImage({
  item,
  loading = 'lazy',
  variant = 'card',
}: GalleryImageProps) {
  const src = variant === 'lightbox' ? item.full : item.thumb;
  const imgWidth = variant === 'lightbox' ? 1200 : item.width;
  const imgHeight = variant === 'lightbox' ? 900 : item.height;
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${item.alt} (${GALERI_PAGE.missingPhotoLabel})`}
        className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-2.5 px-4 text-center ${
          variant === 'lightbox' ? 'bg-surface text-primary' : 'bg-primary/5 text-primary/70'
        }`}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-primary sm:h-12 sm:w-12">
          <ImagePlaceholderIcon className="h-5 w-5 sm:h-6 sm:w-6" />
        </span>
        <span className="text-xs font-medium text-text-muted sm:text-sm">
          {GALERI_PAGE.missingPhotoLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-primary/5">
      <img
        ref={imgRef}
        src={src}
        alt={item.alt}
        loading={loading}
        decoding="async"
        width={imgWidth}
        height={imgHeight}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${
          variant === 'card' ? 'transition-transform duration-300 group-hover:scale-[1.03]' : ''
        }`}
      />
    </div>
  );
}
