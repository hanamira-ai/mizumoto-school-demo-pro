# PROMPT MASTER: SMA Nusa Cendekia demo sites (by Mizumoto Creative Studio)

## 1. Role
Act as a senior front-end developer and UI designer. Build demo websites for a fictional school with React + Vite + Tailwind CSS. Keep the code clean, easy to maintain, and not over-engineered. All visible text is Indonesian. Code, comments, and identifiers are English.

## 2. Identity and purpose
| Item | Value |
|---|---|
| School name | SMA Nusa Cendekia (fictional private senior high school) |
| City | Pekalongan, Jawa Tengah |
| Tagline | Berpikir Jernih, Berkarya Nyata |
| Author | Mizumoto Creative Studio (web design service) |
| Purpose | Three demo sites (Starter, Bisnis, Profesional) that show prospective school clients what each package delivers. Same school, same content base. Only the scope and the color theme differ. |
| Visitors simulated | Prospective parents; the buyer is the school principal or foundation board |
| Tone | Warm, clear, polite Indonesian. Short sentences. Use "kami" and "Anda". |

Hard content rules (Profesional):
- Still forbidden: accreditation claims, rankings, partnerships, testimonials, real school names, names of real competitions or organizations, and any image of students or other minors.
- Allowed, only for the Profesional demo: AI-generated portrait images of fictional ADULT staff (the principal and teachers), plus AI-generated article cover images that contain no people, no faces, and no hands. Portraits must be ordinary-looking Indonesian adults aged 25 to 55, must not resemble any real or public person, and must show no readable text, name tags, or logos.
- Required labels: the footer says this site is a "demo preview" of a fictional school and that photos, names, achievements, and articles are examples only; the pages Profil (Sambutan), Guru dan Staf, Prestasi, and Berita each show a visible note that the photos and content are fictional examples (AI-generated images).
- Kept exceptions for Profesional:
  - (a) The Prestasi page may list clearly fictional achievements that name no real competition or organization, with a visible banner "Contoh isi".
  - (b) Teacher and principal names are fictional, with a visible note that the names are fictional.
  - (c) Blog articles give only general advice, with no statistics, no laws or regulations, no medical advice, and no promises of results.

## 3. Design system
Three themes, one per package. Colors exist ONLY as CSS variables, switched by a data-theme attribute on the root element. Components use the token names, never raw hex values.

| Token | starter | bisnis | pro | Use |
|---|---|---|---|---|
| primary | #1F5E4B | #14325C | #7A1F2B | headings, navbar, main surfaces |
| accent | #E3B23C | #C9972B | #2F7F79 | buttons, highlights, icons |
| on-accent | #1C2B25 | #1B2433 | #FFFFFF | text on accent buttons |
| background | #F6F9F6 | #F7F8FB | #FBF7F3 | page background |
| surface | #E2EFE8 | #E6ECF5 | #F3E7DD | cards, alternate sections |
| text | #1C2B25 | #1B2433 | #2A1A1D | body text |
| text-muted | #586B62 | #5B6577 | #6E5C5F | secondary text |
| on-primary | #FFFFFF | #FFFFFF | #FFFFFF | text on primary surfaces |

Rule: teal in the pro theme is for buttons and icons only, never for small text on the background (contrast too low).

Typography: headings Plus Jakarta Sans (700, 800); body Inter (400, 500, 600). Load from Google Fonts with display=swap, only these weights.
Components: card radius 12px; buttons fully rounded (pill); soft shadow (low opacity, large blur); section padding py-16 on mobile, py-24 on desktop; max content width 1120px. States: hover (slight darken or lift), focus-visible (2px accent ring with offset), disabled (50% opacity, no pointer), form error (red text and border, plus an icon, not color alone).

## 4. Tech stack and code conventions
- React + Vite + Tailwind CSS. Use the TypeScript setup the template already provides.
- `react-router-dom` is already included (`BrowserRouter`) for multi-page routing. No new dependency. Do not add a markdown library, CMS, search library, analytics, comments, or newsletter (and no lightbox library, SEO library, or map library). No icon library: use small inline SVG components.
- Folders: src/config (site settings), src/data (all text and lists), src/components (one component per section/shared UI), src/pages (one component per route), src/themes (CSS variables).
- src/config/site.ts holds: ACTIVE_PACKAGE ('starter' | 'bisnis' | 'pro', set to `'pro'` for this project), SHOW_DEMO_RIBBON (boolean), ALLOW_INDEXING (`false` for demo), SITE_URL (`'https://REPLACE-ME.netlify.app'`), MAPS_EMBED_URL (kept as configured), WHATSAPP_NUMBER '6285640066619', DEFAULT_WA_MESSAGE, and a PACKAGE_INFO map with the ribbon label and price per package: starter "Contoh Paket Starter" / "Harga Perintis Rp 700.000"; bisnis "Contoh Paket Bisnis" / "Harga Perintis Rp 1.500.000"; pro "Contoh Paket Profesional" / "Harga Perintis Rp 2.500.000".
- Changing ACTIVE_PACKAGE must change the whole color theme and the ribbon with no other edit.
- All text and lists live in src/data/content.ts. Changing text must never require editing a component.

## 5. Package scope (build only what the active stage asks)
| Feature | Starter | Bisnis | Profesional |
|---|---|---|---|
| Size | 1 page, max 6 sections | 7 pages + simple 404 | 10 to 12 pages plus blog |
| WhatsApp button and contact form | yes | yes | yes |
| Responsive | yes | yes | yes |
| Google Maps embed | no | yes | yes |
| Photo gallery | no | yes | yes |
| Basic SEO (meta, sitemap, structured data) | no | yes | yes |
| Blog / news | no | no | yes |

Profesional includes everything in Bisnis (Google Maps embed, photo gallery, and basic SEO) plus:
- Sambutan Kepala Sekolah (section inside Profil)
- Guru dan Staf
- Ekstrakurikuler
- Prestasi
- FAQ
- Berita (blog)
- A sample business email address on the Kontak page

Profesional Pendaftaran page: an interactive document checklist and a visit-appointment form that opens WhatsApp. No data is stored, no file upload, no child data is collected. Online registration databases (PPDB Dasar, PPDB Plus) and online document upload are separate paid services and are NOT part of this package or this demo.

Navbar, footer, floating WhatsApp button, and the demo ribbon do not count as sections/pages.

## 6. Profesional structure (twelve pages + article pages + 404)
| # | Page | Route |
|---|---|---|
| 1 | Beranda | `/` |
| 2 | Profil (includes Sambutan Kepala Sekolah section) | `/profil` |
| 3 | Program | `/program` |
| 4 | Ekstrakurikuler | `/ekstrakurikuler` |
| 5 | Fasilitas | `/fasilitas` |
| 6 | Galeri | `/galeri` |
| 7 | Guru dan Staf | `/guru` |
| 8 | Prestasi | `/prestasi` |
| 9 | Pendaftaran | `/pendaftaran` |
| 10 | FAQ | `/faq` |
| 11 | Kontak | `/kontak` |
| 12 | Berita | `/berita` |
| — | Article pages | `/berita/:slug` |
| — | 404 (not found) | `*` (one simple 404 page) |

The Sambutan Kepala Sekolah is a section inside Profil (`/profil`), not a separate page.

Navbar is sticky with navigation links to the pages and a WhatsApp button; on mobile it collapses into a simple menu. Respect the user's reduced-motion setting.

## 7. Conversion flow
1. Every WhatsApp button opens https://wa.me/6285640066619?text=<encoded message> using encodeURIComponent.
2. Contact form fields: nama, nomor WhatsApp, pesan. All required. Validate on submit, show clear Indonesian error messages under each field.
3. On valid submit, build one message: "Halo, saya [nama] (WA: [nomor]). [pesan] (dikirim dari contoh website SMA Nusa Cendekia, Paket [paket])." Open it via the wa.me link in a new tab. Never show a fake "sent" confirmation.
4. If the tab does not open, show the phone number with a "Salin nomor" button.
5. Near the form and the floating button, show small text: "Demo: tombol ini tersambung ke WhatsApp Mizumoto Creative Studio."

## 8. Performance and quality
- No large images. Lazy-load anything below the fold. Limit fonts to the two families above.
- Responsive at 360px, 768px, and 1280px widths with no horizontal scroll.
- Basic accessibility: contrast from the tokens, semantic headings in order, labels on all fields, visible focus, aria-label on icon-only buttons, respect prefers-reduced-motion.
- No errors or warnings in the browser console during normal use.

## 9. Limits and content rules
- Keep all adjusted hard content rules from section 2: still forbid accreditation claims, rankings, partnerships, testimonials, real school names, names of real competitions or organizations, and any image of students or other minors; allow AI-generated adult staff portraits (aged 25 to 55, no real/public likeness, no readable text/name tags/logos) and people-free article covers only for the Profesional demo; include required footer "demo preview" label and visible fictional/AI-generated image notes on Profil (Sambutan), Guru dan Staf, Prestasi, and Berita; keep the earlier exceptions for fictional Prestasi ("Contoh isi" banner), fictional names, and general-advice-only blog articles.
- Do not add any new dependency (no markdown library, CMS, search library, analytics, comments, newsletter, lightbox library, SEO library, or map library). Do not add analytics or backend code.
- Do not change parts that the current stage does not mention.
- Do not put secrets or API keys in the code.
- Do not build features of other packages unless the stage says so.
- If these rules change, update this file too.

## Changes from Starter
- Active package switched from `starter` to `bisnis` (blue and gold theme; ribbon: "Contoh Paket Bisnis" / "Harga Perintis Rp 1.500.000").
- Added config constants in `src/config/site.ts`: `ALLOW_INDEXING = false`, `SITE_URL = 'https://REPLACE-ME.netlify.app'`, and `MAPS_EMBED_URL = ''`.
- Section 4 updated to allow `react-router-dom` (`BrowserRouter`) only—no other new dependencies, no lightbox/SEO/map libraries.
- Section 5 updated to specify Bisnis inclusions (Google Maps embed, photo gallery, basic SEO) and exclusions (blog/news, Guru dan Staf, Prestasi, Ekstrakurikuler, FAQ, Sambutan Kepala Sekolah).
- Section 6 replaced the single-page six-section Starter layout with seven pages (`/`, `/profil`, `/program`, `/fasilitas`, `/galeri`, `/pendaftaran`, `/kontak`) plus one simple 404 page.
- Section 9 reaffirmed hard content rules and updated dependency limits.

## Changes from Bisnis
- Active package switched from `bisnis` to `pro` in `src/config/site.ts` (maroon and teal theme; ribbon: "Contoh Paket Profesional" / "Harga Perintis Rp 2.500.000"); `ALLOW_INDEXING = false`, `SITE_URL`, and `MAPS_EMBED_URL` kept as configured.
- Section 2 content rules adjusted: still forbids accreditation claims, rankings, partnerships, testimonials, photos of real people, real school names, and real competition/organization names; adds exceptions for (a) fictional Prestasi with "Contoh isi" banner, (b) fictional teacher and principal names with initial avatars (no photos) and a visible fictional note, and (c) general-advice-only blog articles.
- Section 4 tightened to explicitly forbid any new dependency (no markdown library, CMS, search library, analytics, comments, or newsletter).
- Section 5 updated to include everything in Bisnis plus Sambutan Kepala Sekolah, Guru dan Staf, Ekstrakurikuler, Prestasi, FAQ, Berita (blog), and a sample business email address on the Kontak page.
- Section 6 expanded to 12 pages (`/` Beranda, `/profil` Profil with Sambutan Kepala Sekolah section, `/program` Program, `/ekstrakurikuler` Ekstrakurikuler, `/fasilitas` Fasilitas, `/galeri` Galeri, `/guru` Guru dan Staf, `/prestasi` Prestasi, `/pendaftaran` Pendaftaran, `/faq` FAQ, `/kontak` Kontak, `/berita` Berita), article pages (`/berita/:slug`), and the 404 page.
- Sections 7 (WhatsApp conversion) and 8 (Performance and quality) kept unchanged.
- Stage P0b content rule update: section 2 (and section 9 summary) now also forbids any image of students or other minors; allows, only for the Profesional demo, AI-generated portraits of ordinary-looking fictional Indonesian adult staff (aged 25 to 55, no resemblance to real/public persons, no readable text, name tags, or logos) and AI-generated article cover images with no people, no faces, and no hands; requires footer "demo preview" disclaimer stating photos, names, achievements, and articles are examples only, plus visible fictional/AI-generated image notes on Profil (Sambutan), Guru dan Staf, Prestasi, and Berita; keeps earlier exceptions for fictional achievements ("Contoh isi" banner), fictional names, and general-advice-only articles.
- Profesional Pendaftaran page: an interactive document checklist and a visit-appointment form that opens WhatsApp. No data is stored, no file upload, no child data is collected. Online registration databases (PPDB Dasar, PPDB Plus) and online document upload are separate paid services and are NOT part of this package or this demo.

