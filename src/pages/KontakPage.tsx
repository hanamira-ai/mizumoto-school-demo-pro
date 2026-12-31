import { ContactSection } from '../components/ContactSection';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function KontakPage() {
  usePageMeta(PAGE_META.kontak);

  return <ContactSection headingAs="h1" />;
}
