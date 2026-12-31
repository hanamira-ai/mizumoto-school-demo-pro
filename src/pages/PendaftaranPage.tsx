import { RegistrationSection } from '../components/RegistrationSection';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function PendaftaranPage() {
  usePageMeta(PAGE_META.pendaftaran);

  return <RegistrationSection headingAs="h1" />;
}
