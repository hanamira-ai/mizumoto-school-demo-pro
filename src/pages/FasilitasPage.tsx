import { FacilitiesSection } from '../components/FacilitiesSection';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function FasilitasPage() {
  usePageMeta(PAGE_META.fasilitas);

  return <FacilitiesSection headingAs="h1" />;
}
