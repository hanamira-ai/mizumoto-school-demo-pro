import { ProgramsSection } from '../components/ProgramsSection';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProgramPage() {
  usePageMeta(PAGE_META.program);

  return <ProgramsSection headingAs="h1" />;
}
