import assert from 'node:assert/strict';
import test from 'node:test';
import { NAV_MENU } from '../data/content';
import { getActiveGroupIds, isGroupActive, isPathActive } from './navigation';

test('isPathActive matches root strictly and nested routes by prefix', () => {
  assert.equal(isPathActive('/', '/'), true);
  assert.equal(isPathActive('/profil', '/'), false);
  assert.equal(isPathActive('/berita', '/berita'), true);
  assert.equal(isPathActive('/berita/tips-belajar', '/berita'), true);
  assert.equal(isPathActive('/berita-lain', '/berita'), false);
  assert.equal(isPathActive('/guru/', '/guru'), true);
});

test('isGroupActive highlights parent group when any child route matches', () => {
  const tentangChildren = [
    { to: '/profil' },
    { to: '/guru' },
    { to: '/prestasi' },
  ];
  assert.equal(isGroupActive('/profil', tentangChildren), true);
  assert.equal(isGroupActive('/guru', tentangChildren), true);
  assert.equal(isGroupActive('/prestasi', tentangChildren), true);
  assert.equal(isGroupActive('/program', tentangChildren), false);
});

test('getActiveGroupIds returns matching group id from NAV_MENU', () => {
  assert.deepEqual(getActiveGroupIds('/', NAV_MENU), []);
  assert.deepEqual(getActiveGroupIds('/guru', NAV_MENU), ['tentang']);
  assert.deepEqual(getActiveGroupIds('/ekstrakurikuler', NAV_MENU), ['akademik']);
  assert.deepEqual(getActiveGroupIds('/faq', NAV_MENU), ['pendaftaran']);
  assert.deepEqual(getActiveGroupIds('/berita/contoh-artikel', NAV_MENU), []);
});
