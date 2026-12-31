import { AboutSection } from '../components/AboutSection';
import { BeritaTeaserSection } from '../components/BeritaTeaserSection';
import { ClosingCtaSection } from '../components/ClosingCtaSection';
import { GalleryTeaserSection } from '../components/GalleryTeaserSection';
import { HeroSection } from '../components/HeroSection';
import { ProgramsSection } from '../components/ProgramsSection';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildEducationalOrganizationJsonLd } from '../utils/seo';

const BERANDA_JSON_LD = buildEducationalOrganizationJsonLd();

export function BerandaPage() {
  usePageMeta({
    ...PAGE_META.beranda,
    jsonLd: BERANDA_JSON_LD,
  });

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProgramsSection
        headingAs="h2"
        showDetails={false}
        teaserLinkTo="/program"
      />
      <GalleryTeaserSection />
      <BeritaTeaserSection />
      <ClosingCtaSection />
    </>
  );
}
