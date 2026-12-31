import type {
  ExtracurricularCategory,
  ExtracurricularItem,
} from '../data/content';

export function filterExtracurriculars(
  items: ReadonlyArray<ExtracurricularItem>,
  category: ExtracurricularCategory,
): ExtracurricularItem[] {
  if (category === 'Semua') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function toggleAccordionId(openIds: ReadonlyArray<string>, id: string): string[] {
  return openIds.includes(id)
    ? openIds.filter((item) => item !== id)
    : [...openIds, id];
}
