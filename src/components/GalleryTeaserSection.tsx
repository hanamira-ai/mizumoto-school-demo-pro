import { Link } from 'react-router-dom';
import { BERANDA_GALLERY_TEASER, GALERI_PAGE } from '../data/content';
import { GalleryImage } from './GalleryImage';
import { ArrowRightIcon } from './Icons';

export function GalleryTeaserSection() {
  const previewItems = GALERI_PAGE.items.slice(0, 3);

  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {BERANDA_GALLERY_TEASER.heading}
            </h2>
            <p className="text-base leading-relaxed text-text-muted">
              {BERANDA_GALLERY_TEASER.intro}
            </p>
          </div>

          <Link
            to="/galeri"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/25 bg-background px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/50 sm:self-auto"
          >
            <span>{BERANDA_GALLERY_TEASER.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewItems.map((item) => (
            <Link
              key={item.id}
              to="/galeri"
              className="group flex flex-col overflow-hidden rounded-[12px] border border-primary/10 bg-background shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <GalleryImage item={item} loading="lazy" variant="card" />
              <div className="px-5 py-4">
                <p className="text-sm font-semibold text-primary sm:text-base">
                  {item.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
