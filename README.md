# SMA Nusa Cendekia — Website Demo (Paket Profesional)

Website demo sekolah menengah atas swasta fiktif **SMA Nusa Cendekia** (Pekalongan, Jawa Tengah), dirancang dan dibangun oleh **Mizumoto Creative Studio** untuk memperlihatkan cakupan tampilan, navigasi terkelompok, blog berita, alur persiapan pendaftaran, dan konversi WhatsApp bagi **Paket Profesional**.

> **Catatan Demo Preview:** SMA Nusa Cendekia adalah sekolah fiktif untuk contoh tampilan. Seluruh alamat, angka, nama guru/kepala sekolah, prestasi, email contoh, dan artikel hanyalah simulasi. Seluruh gambar yang terpasang—hero, 9 foto galeri, 9 potret guru/staf (termasuk kepala sekolah), dan 5 sampul artikel bebas manusia—adalah ilustrasi buatan AI untuk keperluan demo. Tombol WhatsApp pada demo ini tersambung ke WhatsApp Mizumoto Creative Studio.

## Daftar Halaman

| Halaman | Route | Ringkasan |
| --- | --- | --- |
| Beranda | `/` | Hero, ringkasan tentang sekolah & statistik, cuplikan program, 3 foto galeri, 3 berita terbaru, dan ajakan hubungi WhatsApp |
| Profil | `/profil` | Sejarah singkat, visi, Sambutan Kepala Sekolah dengan potret menonjol yang dapat diperbesar (fullscreen lightbox) serta fallback inisial, misi, dan empat nilai utama sekolah |
| Program | `/program` | Tiga program pendidikan lengkap dengan daftar kegiatan utama |
| Ekstrakurikuler | `/ekstrakurikuler` | Delapan kegiatan ekstrakurikuler dengan ikon SVG inline dan saringan kategori |
| Fasilitas | `/fasilitas` | Enam fasilitas sekolah beserta deskripsi detail |
| Galeri | `/galeri` | Grid responsif 9 foto sekolah (dua ukuran WebP) dengan penampil foto bawaan |
| Guru dan Staf | `/guru` | Sembilan kartu pendidik fiktif dengan potret WebP buatan AI (400×400) dan fallback otomatis avatar inisial |
| Prestasi | `/prestasi` | Linimasa prestasi fiktif per tahun (2024–2026) dengan spanduk `"Contoh isi"` |
| Pendaftaran | `/pendaftaran` | Alur pendaftaran 4 langkah, daftar centang berkas interaktif di memori (tanpa simpan data/unggah file), formulir **Buat Janji Kunjungan** via WhatsApp, serta tautan cepat ke FAQ dan tips orang tua |
| FAQ | `/faq` | Delapan tanya jawab berbentuk akordeon yang aksesibel (mouse & keyboard) |
| Kontak | `/kontak` | Alamat, jam layanan, contoh email bisnis (teks biasa), tombol & formulir WhatsApp tervalidasi, serta peta lokasi Google Maps |
| Berita | `/berita` | Daftar 5 artikel terbaru dengan sampul WebP buatan AI (thumbnail 640×360, fallback pola SVG), tanggal Indonesia, waktu baca, dan filter kategori |
| Artikel Berita | `/berita/:slug` | Halaman baca nyaman (~65 karakter per baris), banner sampul penuh (1200×675), tautan kembali, CTA WhatsApp, 2 artikel terkait, dan fallback 404 untuk slug salah |
| 404 | `*` | Halaman pemberitahuan alamat tidak ditemukan dengan tautan kembali ke Beranda |

## Fitur Utama

- **Navigasi terkelompok & responsif (`react-router-dom`):** Menu desktop dengan dropdown **Tentang**, **Akademik**, dan **Pendaftaran** (mendukung hover, klik, `Enter`, `Space`, `Esc`, klik di luar, dan fokus keluar) serta penanda aktif pada menu induk. Menu mobile berupa akordeon yang otomatis menutup setelah memilih halaman.
- **Lazy-loading halaman (`React.lazy` & `Suspense`):** Seluruh komponen halaman dimuat sesuai rute agar beban muat awal tetap ringan tanpa dependensi tambahan.
- **Potret Kepala Sekolah menonjol & fullscreen lightbox:** Pada halaman Profil, potret kepala sekolah tampil berbingkai menonjol dengan tombol **Perbesar foto** yang membuka modal layar penuh aksesibel (latar buram gelap, tombol tutup, `Escape`, klik luar, *focus trap*, penguncian gulir halaman, dan pengembalian fokus ke tombol pemicu).
- **Aset gambar teroptimasi dengan fallback otomatis:**
  - **Guru dan Staf (`StaffAvatar`):** 9 potret WebP persegi `400×400` (~64 KB total) yang otomatis kembali ke avatar inisial berwarna token bila file hilang atau gagal dimuat.
  - **Berita (`ArticleCover`):** 5 sampul artikel rasio 16:9 bebas manusia/wajah/tangan dalam dua ukuran WebP—thumbnail `640×360` (~106 KB total) untuk kartu daftar (*lazy*) dan gambar penuh `1200×675` (*eager*, `fetchPriority="high"`) untuk halaman baca—dengan fallback otomatis pola SVG bawaan tema.
  - **Galeri:** 9 foto WebP dalam dua ukuran (`600×450` dan `1200×900`) dengan *lazy-loading* dan lightbox navigasi panah/keyboard.
- **Blog Berita tanpa pustaka tambahan:** Lima artikel tersusun rapi di `src/data/articles.ts`, diformat tanggal `id-ID` lewat `Intl.DateTimeFormat`, dihitung estimasi waktu baca dari jumlah kata, dan dilengkapi filter kategori (`Semua`, `Tips Belajar`, `Kegiatan`, `Info Sekolah`).
- **Halaman Pendaftaran interaktif tanpa penyimpanan data:**
  - Daftar centang kesiapan 4 berkas (berjalan murni di memori browser—tanpa `localStorage`, cookie, maupun unggah file) lengkap dengan indikator progres, tombol **Reset**, dan pesan siap kunjungan.
  - Formulir **Buat Janji Kunjungan** (nama orang tua/wali, pilihan hari `Senin`–`Jumat`, rentang jam `08.00–14.00`, dan catatan opsional hingga 200 karakter tanpa meminta data anak) dengan validasi inline berbahasa Indonesia, penyusunan pesan WhatsApp otomatis, serta fallback **Salin nomor** & **Buka WhatsApp** bila pop-up diblokir.
  - Dua kartu tautan bantu menuju `/faq` dan artikel `/berita/memilih-sma-yang-cocok`.
- **Google Maps embed tanpa API key:** Peta lokasi Pekalongan melalui `<iframe>` yang dimuat *lazy*, tombol **Buka di Google Maps**, dan placeholder bila URL dikosongkan.
- **Alur konversi WhatsApp:** Semua tombol WhatsApp mengarah ke `https://wa.me/...` dengan pesan otomatis terenkode URL. Formulir Kontak memvalidasi nama, nomor WhatsApp, dan pesan sebelum membuka WhatsApp di tab baru lengkap dengan fallback **Salin nomor**.
- **SEO lengkap tanpa pustaka tambahan:** Hook `usePageMeta` mengatur `title`, `meta description`, `canonical`, dan tag Open Graph per halaman serta per artikel (`og:type="article"` dan `og:image` khusus halaman artikel). Menyertakan JSON-LD `EducationalOrganization` di Beranda (tanpa `image`, telepon, atau email) dan `Article` (dengan `image` absolut dari `SITE_URL`) di halaman artikel, `meta robots` (`noindex, nofollow` selama `ALLOW_INDEXING = false`), serta `public/sitemap.xml` berisi 17 URL (12 halaman + 5 artikel).
- **Label transparansi demo:** Footer dan halaman `Profil` (Sambutan), `Guru dan Staf`, serta `Berita` menampilkan catatan bahwa foto dan nama bersifat fiktif (gambar buatan AI), sedangkan halaman `Prestasi` mempertahankan spanduk `"Contoh isi"`.
- **Sistem tema multi-paket & aksesibilitas:** Tiga tema berbasis CSS custom properties melalui `data-theme`, tanpa nilai hex di komponen, `focus-visible` yang jelas, dan dukungan `prefers-reduced-motion`.

## Ruang Lingkup Paket Profesional

Mencakup seluruh fitur **Paket Bisnis** ditambah: Sambutan Kepala Sekolah (dengan potret menonjol & fullscreen lightbox di dalam halaman Profil), Guru dan Staf, Ekstrakurikuler, Prestasi, FAQ, Berita (blog + halaman artikel), contoh alamat email bisnis di halaman Kontak, serta halaman Pendaftaran yang diperkuat (daftar centang berkas di memori + formulir janji kunjungan via WhatsApp).

> **Batasan layanan:** Website ini **tidak** menyimpan data pendaftar, **tidak** mengumpulkan data anak, dan **tidak** menyediakan fitur unggah berkas. Database pendaftaran online (**PPDB Dasar**, **PPDB Plus**) serta unggah dokumen online adalah layanan berbayar terpisah dan bukan bagian dari Paket Profesional maupun demo ini.

## Struktur Folder

```text
.
├── docs/
│   └── PROMPT_MASTER.md       # Spesifikasi & aturan konten demo
├── public/
│   ├── _redirects             # Aturan SPA fallback untuk Netlify
│   ├── robots.txt
│   ├── sitemap.xml            # 12 halaman + 5 artikel
│   └── images/
│       ├── hero.webp
│       ├── gallery/           # 9 foto 1200×900 + thumb/ 600×450
│       ├── staff/             # 9 potret 400×400 (01-rahayu.webp – 09-maya.webp)
│       └── articles/          # 5 sampul 1200×675 + thumb/ 640×360
└── src/
    ├── config/site.ts         # Pengaturan paket, pita demo, URL, Maps, indexing
    ├── data/                  # Konten halaman (content.ts) & artikel (articles.ts)
    ├── components/            # Navbar, Footer, StaffAvatar, ArticleCover, PortraitLightbox, RegistrationSection, dll.
    ├── hooks/                 # usePageMeta, dll.
    ├── pages/                 # Halaman rute (dimuat lazy via React.lazy)
    ├── themes/                # Token warna CSS custom properties per paket
    └── utils/                 # Helper & 5 file unit test (*.test.ts)
```

## Teknologi

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router DOM v7 (`BrowserRouter`)
- Google Fonts: **Plus Jakarta Sans** (700, 800) & **Inter** (400, 500, 600)
- `node:test` (dijalankan melalui `tsx`) untuk pengujian unit (20 test di 5 file `src/utils/*.test.ts`)

## Menjalankan Secara Lokal

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan (port 3000)
npm run dev

# 3. Cek tipe TypeScript
npm run lint

# 4. Jalankan seluruh unit test (20 test)
npx tsx --test src/utils/*.test.ts

# 5. Buat build produksi
npm run build

# 6. Pratinjau hasil build produksi
npm run preview
```

Hasil build statis berada di folder `dist/`. File `public/_redirects` (`/*  /index.html  200`) sudah disiapkan agar akses langsung ke sub-rute (seperti `/berita/lima-kebiasaan-belajar-efektif` atau `/pendaftaran`) berjalan normal di Netlify.

## How to switch package

Buka `src/config/site.ts` dan ubah dua konstanta berikut:

- `ACTIVE_PACKAGE`: `'starter' | 'bisnis' | 'pro'`
  - `'starter'` — tema hijau & amber, `"Contoh Paket Starter"`, `"Harga Perintis Rp 700.000"`
  - `'bisnis'` — tema biru navy & emas, `"Contoh Paket Bisnis"`, `"Harga Perintis Rp 1.500.000"`
  - `'pro'` — tema marun & teal, `"Contoh Paket Profesional"`, `"Harga Perintis Rp 2.500.000"` *(aktif saat ini)*
- `SHOW_DEMO_RIBBON`: `true` untuk menampilkan pita demo di bagian paling atas, atau `false` untuk menyembunyikannya.

## How to add a blog article

1. Buka `src/data/articles.ts` dan tambahkan satu objek baru ke array `ARTICLES` dengan properti:
   - `slug`: huruf kecil dengan tanda hubung (unik, contoh `'tips-diskusi-kelompok'`)
   - `title`: judul artikel dalam bahasa Indonesia
   - `category`: `'Tips Belajar' | 'Kegiatan' | 'Info Sekolah'`
   - `date`: format ISO `'YYYY-MM-DD'`
   - `excerpt`: ringkasan satu sampai dua kalimat (dipakai juga sebagai `meta description` halaman artikel)
   - `cover` *(opsional)*: objek `{ thumb, full, alt }` yang merujuk ke gambar WebP rasio 16:9 di `public/images/articles/` (pada demo, awali `alt` dengan `'Ilustrasi buatan AI: ...'`). Bila dikosongkan, kartu dan halaman artikel otomatis memakai sampul SVG bawaan.
   - `body`: array blok `{ type: 'paragraph', text: '...' }` atau `{ type: 'h2', text: '...' }`
2. Tambahkan alamat artikel baru tersebut ke `public/sitemap.xml`:
   ```xml
   <url>
     <loc>https://REPLACE-ME.netlify.app/berita/tips-diskusi-kelompok</loc>
   </url>
   ```
3. Jalankan `npx tsx --test src/utils/*.test.ts` untuk memastikan seluruh unit test (termasuk format tanggal, panjang teks artikel, dan daftar sitemap) tetap lolos.

## How to replace the hero photo & gallery images

- **Hero:** Ganti `public/images/hero.webp` (rasio 16:10, WebP) dan perbarui `HERO_CONTENT.imageAlt` di `src/data/content.ts`.
- **Galeri:** Ganti file `public/images/gallery/NN-nama.webp` (1200×900) dan `public/images/gallery/thumb/NN-nama.webp` (600×450), perbarui `alt`/`caption` di `GALERI_PAGE.items`, lalu hapus `GALERI_PAGE.aiIllustrationNote` bila sudah memakai foto asli.

## How to replace staff and article images

Saat ini seluruh **9 potret guru/staf** dan **5 sampul artikel** sudah terpasang sebagai file WebP lokal:

- **Potret guru dan staf:** Ganti file WebP persegi `400×400` (target ≤ 30 KB) di `public/images/staff/` (`01-rahayu.webp` hingga `09-maya.webp`), lalu perbarui properti `photo` dan `photoAlt` pada `GURU_PAGE.items` serta `PROFIL_PAGE.principalWelcome` di `src/data/content.ts`. Pastikan `01-rahayu.webp` (potret kepala sekolah) tetap tajam karena juga ditampilkan dalam lightbox layar penuh di halaman Profil. Jika file hilang atau dikosongkan, komponen otomatis menampilkan avatar inisial.
- **Sampul artikel berita:** Ganti dua ukuran WebP rasio 16:9: ukuran penuh `1200×675` (target ≤ 120 KB) di `public/images/articles/slug.webp` dan thumbnail `640×360` (target ≤ 45 KB) di `public/images/articles/thumb/slug.webp`, lalu perbarui properti `cover` (`thumb`, `full`, `alt`) pada artikel terkait di `src/data/articles.ts`. Jika file hilang atau dikosongkan, komponen otomatis menampilkan pola SVG bawaan.
- **Untuk website klien sungguhan:** Gunakan foto asli dengan izin tertulis dari pihak yang difoto, sesuaikan teks `alt` secara akurat, dan hapus catatan fiktif / gambar buatan AI pada halaman `Profil`, `Guru dan Staf`, `Berita`, `Galeri`, serta `footerDisclaimer` di `src/data/content.ts`.

## How to fill MAPS_EMBED_URL

Buka Google Maps -> **Share** -> **Embed a map** -> salin nilai `src` dari `<iframe>` -> tempel ke `MAPS_EMBED_URL` di `src/config/site.ts`, lalu sesuaikan `CONTACT_CONTENT.map.openMapsUrl` di `src/data/content.ts`.

## SEO checklist for a real client

Sebelum website diluncurkan untuk sekolah sungguhan, selesaikan daftar berikut:

1. Ubah `ALLOW_INDEXING` menjadi `true` di `src/config/site.ts` dan hapus tag `<meta name="robots" content="noindex, nofollow" />` di `index.html`.
2. Ubah `SITE_URL` di `src/config/site.ts` ke domain asli sekolah (tanpa garis miring di akhir).
3. Perbarui `public/sitemap.xml` dan `public/robots.txt`: ganti semua alamat placeholder `https://REPLACE-ME.netlify.app` dengan domain asli sekolah.
4. Perbarui `MAPS_EMBED_URL` di `src/config/site.ts`, nomor WhatsApp tujuan, `CONTACT_CONTENT.map.openMapsUrl`, serta alamat email bisnis asli (`info@nusacendekia.example` beserta catatan contohnya) di `src/data/content.ts`.
5. Ganti seluruh nama fiktif (`Sambutan Kepala Sekolah` di Profil dan daftar `Guru dan Staf`), prestasi fiktif (`Prestasi`), dan artikel contoh (`src/data/articles.ts`) dengan konten asli sekolah.
6. Ganti seluruh aset gambar demo buatan AI dengan foto asli berizin: `public/images/hero.webp`, 9 foto galeri di `public/images/gallery/` (dan `thumb/`), 9 potret staf di `public/images/staff/`, serta 5 sampul artikel di `public/images/articles/` (dan `thumb/`), lalu perbarui seluruh teks `alt`.
7. Hapus spanduk `"Contoh isi"` pada halaman `Prestasi` serta catatan konten fiktif / gambar buatan AI pada halaman `Profil`, `Guru dan Staf`, `Berita`, `Galeri`, dan `footerDisclaimer` di `src/data/content.ts`.
8. Sembunyikan pita demo dengan mengatur `SHOW_DEMO_RIBBON = false` di `src/config/site.ts`, perbarui judul statis di `index.html` (hapus label `"Contoh Paket Profesional"`), dan sesuaikan `PAGE_META` serta catatan demo di `src/data/content.ts`.

## Lisensi & Kredit

Dibuat oleh **Mizumoto Creative Studio** sebagai contoh portofolio website sekolah **Paket Profesional**. Bebas disesuaikan untuk kebutuhan proyek internal sesuai kebijakan studio.
