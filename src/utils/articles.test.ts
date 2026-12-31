import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { ARTICLES } from '../data/articles';
import { GURU_PAGE, PROFIL_PAGE } from '../data/content';
import {
  computeReadingTimeMinutes,
  filterArticlesByCategory,
  findArticleBySlug,
  formatArticleDate,
  getArticleWordCount,
  getRelatedArticles,
  getSortedArticles,
} from './articles';

test('all five articles exist, are sorted newest first, and have 250-350 word bodies with no forbidden claims', () => {
  assert.equal(ARTICLES.length, 5);

  const sorted = getSortedArticles(ARTICLES);
  assert.deepEqual(
    sorted.map((a) => a.slug),
    [
      'lima-kebiasaan-belajar-efektif',
      'proyek-kewirausahaan-siswa',
      'memilih-sma-yang-cocok',
      'kelas-kecil-dan-percaya-diri',
      'hari-pertama-di-sma',
    ],
  );

  const forbidden =
    /akreditasi|peringkat|terbaik|dijamin|garansi|penelitian|survei|riset|undang-undang|permen|medis|dokter|penyakit|%/i;

  for (const article of ARTICLES) {
    const wordCount = getArticleWordCount(article);
    assert.ok(
      wordCount >= 250 && wordCount <= 350,
      `${article.slug} wordCount is ${wordCount}, expected 250-350`,
    );
    const fullText = article.body.map((b) => b.text).join(' ');
    assert.equal(
      forbidden.test(fullText),
      false,
      `${article.slug} contains forbidden term`,
    );
  }
});

test('formatArticleDate formats ISO dates in Indonesian (id-ID)', () => {
  assert.equal(formatArticleDate('2026-11-10'), '10 November 2026');
  assert.equal(formatArticleDate('2026-08-12'), '12 Agustus 2026');
});

test('computeReadingTimeMinutes rounds up with a minimum of 1 minute', () => {
  assert.equal(computeReadingTimeMinutes(180), 1);
  assert.equal(computeReadingTimeMinutes(250), 2);
  assert.equal(computeReadingTimeMinutes(340), 2);
  assert.equal(computeReadingTimeMinutes(401), 3);
});

test('filterArticlesByCategory filters properly and keeps newest-first ordering', () => {
  assert.equal(filterArticlesByCategory(ARTICLES, 'Semua').length, 5);
  assert.deepEqual(
    filterArticlesByCategory(ARTICLES, 'Tips Belajar').map((a) => a.slug),
    ['lima-kebiasaan-belajar-efektif', 'hari-pertama-di-sma'],
  );
  assert.deepEqual(
    filterArticlesByCategory(ARTICLES, 'Kegiatan').map((a) => a.slug),
    ['proyek-kewirausahaan-siswa'],
  );
  assert.deepEqual(
    filterArticlesByCategory(ARTICLES, 'Info Sekolah').map((a) => a.slug),
    ['memilih-sma-yang-cocok', 'kelas-kecil-dan-percaya-diri'],
  );
});

test('getRelatedArticles returns 2 articles prioritizing same category then newest others', () => {
  const tips = findArticleBySlug(ARTICLES, 'lima-kebiasaan-belajar-efektif')!;
  const tipsRelated = getRelatedArticles(ARTICLES, tips);
  assert.equal(tipsRelated.length, 2);
  assert.equal(tipsRelated[0].slug, 'hari-pertama-di-sma');
  assert.equal(tipsRelated[1].slug, 'proyek-kewirausahaan-siswa');

  const kegiatan = findArticleBySlug(ARTICLES, 'proyek-kewirausahaan-siswa')!;
  const kegiatanRelated = getRelatedArticles(ARTICLES, kegiatan);
  assert.equal(kegiatanRelated.length, 2);
  assert.equal(kegiatanRelated[0].slug, 'lima-kebiasaan-belajar-efektif');
  assert.equal(kegiatanRelated[1].slug, 'memilih-sma-yang-cocok');

  assert.equal(findArticleBySlug(ARTICLES, 'tidak-ada'), undefined);
});

test('all referenced staff portraits and article covers exist under public/ with required AI alt prefixes', () => {
  const publicDir = path.resolve(process.cwd(), 'public');

  for (const article of ARTICLES) {
    if (!article.cover) continue;
    assert.ok(
      article.cover.alt.startsWith('Ilustrasi buatan AI: '),
      `${article.slug} alt must start with "Ilustrasi buatan AI: "`,
    );
    const fullPath = path.join(publicDir, article.cover.full.replace(/^\//, ''));
    const thumbPath = path.join(publicDir, article.cover.thumb.replace(/^\//, ''));
    assert.ok(fs.existsSync(fullPath), `Missing article full cover: ${fullPath}`);
    assert.ok(fs.existsSync(thumbPath), `Missing article thumb cover: ${thumbPath}`);
    assert.ok(fs.statSync(fullPath).size <= 122880, `${article.slug} full exceeds 120 KB`);
    assert.ok(fs.statSync(thumbPath).size <= 46080, `${article.slug} thumb exceeds 45 KB`);
  }

  const principal = PROFIL_PAGE.principalWelcome;
  if (principal.photo) {
    assert.ok(
      principal.photoAlt?.startsWith('Potret fiktif buatan AI: '),
      'Principal alt must start with "Potret fiktif buatan AI: "',
    );
    const filePath = path.join(publicDir, principal.photo.replace(/^\//, ''));
    assert.ok(fs.existsSync(filePath), `Missing principal photo: ${filePath}`);
    assert.ok(fs.statSync(filePath).size <= 30720, 'Principal photo exceeds 30 KB');
  }

  for (const member of GURU_PAGE.items) {
    if (!member.photo) continue;
    assert.ok(
      member.photoAlt?.startsWith('Potret fiktif buatan AI: '),
      `${member.id} alt must start with "Potret fiktif buatan AI: "`,
    );
    const filePath = path.join(publicDir, member.photo.replace(/^\//, ''));
    assert.ok(fs.existsSync(filePath), `Missing staff photo: ${filePath}`);
    assert.ok(fs.statSync(filePath).size <= 30720, `${member.id} photo exceeds 30 KB`);
  }
});
