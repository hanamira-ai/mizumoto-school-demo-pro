import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ARTICLES } from '../data/articles';
import { PAGE_META } from '../data/content';
import {
  buildArticleJsonLd,
  buildCanonicalUrl,
  buildEducationalOrganizationJsonLd,
  buildPageTitle,
} from './seo';

test('buildPageTitle uses required Paket Profesional format', () => {
  assert.equal(
    buildPageTitle('Beranda'),
    'Beranda | SMA Nusa Cendekia (Contoh Paket Profesional)',
  );
  assert.equal(
    buildPageTitle('Kontak'),
    'Kontak | SMA Nusa Cendekia (Contoh Paket Profesional)',
  );
  assert.equal(
    buildPageTitle('Berita'),
    'Berita | SMA Nusa Cendekia (Contoh Paket Profesional)',
  );
});

test('buildCanonicalUrl normalizes trailing slashes', () => {
  assert.equal(
    buildCanonicalUrl('/', 'https://REPLACE-ME.netlify.app'),
    'https://REPLACE-ME.netlify.app/',
  );
  assert.equal(
    buildCanonicalUrl('/profil', 'https://REPLACE-ME.netlify.app/'),
    'https://REPLACE-ME.netlify.app/profil',
  );
  assert.equal(
    buildCanonicalUrl('berita/hari-pertama-di-sma/', 'https://example.sch.id'),
    'https://example.sch.id/berita/hari-pertama-di-sma',
  );
});

test('all page meta descriptions are between 120 and 155 characters with no ranking or accreditation claims', () => {
  const forbidden = /akreditasi|peringkat|terbaik|juara|penghargaan|testimoni/i;
  for (const [key, meta] of Object.entries(PAGE_META)) {
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 155,
      `${key} description length ${meta.description.length} is outside 120-155`,
    );
    assert.equal(
      forbidden.test(meta.description),
      false,
      `${key} description contains forbidden claim`,
    );
  }
});

test('EducationalOrganization JSON-LD includes required fields and excludes telephone/email', () => {
  const schema = buildEducationalOrganizationJsonLd('https://REPLACE-ME.netlify.app');
  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'EducationalOrganization');
  assert.equal(schema.name, 'SMA Nusa Cendekia');
  assert.equal(schema.url, 'https://REPLACE-ME.netlify.app/');
  assert.deepEqual(schema.address, {
    '@type': 'PostalAddress',
    addressLocality: 'Pekalongan',
    addressRegion: 'Jawa Tengah',
    addressCountry: 'ID',
  });
  assert.equal('telephone' in schema, false);
  assert.equal('email' in schema, false);
  assert.equal('image' in schema, false);
});

test('Article JSON-LD includes headline, datePublished, Organization author/publisher, description, image when available, and excludes telephone/email', () => {
  const withCover = ARTICLES.find((a) => Boolean(a.cover))!;
  const schema = buildArticleJsonLd(withCover, 'https://REPLACE-ME.netlify.app');
  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'Article');
  assert.equal(schema.headline, withCover.title);
  assert.equal(schema.datePublished, withCover.date);
  assert.equal(schema.description, withCover.excerpt);
  assert.equal(
    schema.image,
    `https://REPLACE-ME.netlify.app${withCover.cover!.full}`,
  );
  assert.deepEqual(schema.author, {
    '@type': 'Organization',
    name: 'SMA Nusa Cendekia',
  });
  assert.deepEqual(schema.publisher, {
    '@type': 'Organization',
    name: 'SMA Nusa Cendekia',
  });
  assert.equal(
    schema.mainEntityOfPage,
    `https://REPLACE-ME.netlify.app/berita/${withCover.slug}`,
  );
  assert.equal('telephone' in schema, false);
  assert.equal('email' in schema, false);

  const withoutCover = ARTICLES.find((a) => !a.cover);
  if (withoutCover) {
    const fallbackSchema = buildArticleJsonLd(
      withoutCover,
      'https://REPLACE-ME.netlify.app',
    );
    assert.equal('image' in fallbackSchema, false);
  }
});

test('public/sitemap.xml lists all 12 pages and all 5 article URLs', () => {
  const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const expectedPaths = [
    '/',
    '/profil',
    '/program',
    '/ekstrakurikuler',
    '/fasilitas',
    '/galeri',
    '/guru',
    '/prestasi',
    '/pendaftaran',
    '/faq',
    '/kontak',
    '/berita',
    ...ARTICLES.map((a) => `/berita/${a.slug}`),
  ];

  for (const p of expectedPaths) {
    const loc = `https://REPLACE-ME.netlify.app${p}`;
    assert.ok(sitemap.includes(`<loc>${loc}</loc>`), `Missing sitemap loc: ${loc}`);
  }
});
