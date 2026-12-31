import assert from 'node:assert/strict';
import test from 'node:test';
import { EKSTRAKURIKULER_PAGE } from '../data/content';
import { filterExtracurriculars, toggleAccordionId } from './contentFilters';

test('filterExtracurriculars returns all 8 items for Semua and filters accurately per category', () => {
  assert.equal(filterExtracurriculars(EKSTRAKURIKULER_PAGE.items, 'Semua').length, 8);
  assert.deepEqual(
    filterExtracurriculars(EKSTRAKURIKULER_PAGE.items, 'Olahraga').map((i) => i.name),
    ['Basket', 'Futsal'],
  );
  assert.deepEqual(
    filterExtracurriculars(EKSTRAKURIKULER_PAGE.items, 'Seni').map((i) => i.name),
    ['Paduan Suara', 'Seni Rupa'],
  );
  assert.deepEqual(
    filterExtracurriculars(EKSTRAKURIKULER_PAGE.items, 'Akademik').map((i) => i.name),
    ['Robotik dan Pemrograman', 'Jurnalistik'],
  );
  assert.deepEqual(
    filterExtracurriculars(EKSTRAKURIKULER_PAGE.items, 'Kepemimpinan').map((i) => i.name),
    ['Pramuka', 'Kewirausahaan Siswa'],
  );
});

test('toggleAccordionId supports opening multiple items and collapsing individually', () => {
  const first = toggleAccordionId([], 'a');
  assert.deepEqual(first, ['a']);
  const second = toggleAccordionId(first, 'b');
  assert.deepEqual(second, ['a', 'b']);
  const collapsed = toggleAccordionId(second, 'a');
  assert.deepEqual(collapsed, ['b']);
});
