export interface NavLinkItem {
  to: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export type ProgramIconKey = 'science' | 'language' | 'entrepreneurship';

export interface ProgramItem {
  id: string;
  icon: ProgramIconKey;
  title: string;
  description: string;
  details: string[];
}

export type FacilityIconKey =
  | 'scienceLab'
  | 'computerLab'
  | 'library'
  | 'sportsField'
  | 'classroom'
  | 'prayerRoom';

export interface FacilityItem {
  id: string;
  icon: FacilityIconKey;
  title: string;
  description: string;
  detail: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface RegistrationStep {
  number: string;
  title: string;
  description: string;
}

export interface StaffMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  description: string;
  avatarTone: 'primary' | 'accent';
  photo?: string;
  photoAlt?: string;
}

export type ExtracurricularCategory =
  | 'Semua'
  | 'Olahraga'
  | 'Seni'
  | 'Akademik'
  | 'Kepemimpinan';

export type ExtracurricularIconKey =
  | 'scout'
  | 'basketball'
  | 'futsal'
  | 'choir'
  | 'robotics'
  | 'journalism'
  | 'entrepreneur'
  | 'art';

export interface ExtracurricularItem {
  id: string;
  icon: ExtracurricularIconKey;
  name: string;
  day: string;
  category: Exclude<ExtracurricularCategory, 'Semua'>;
  description: string;
}

export interface AchievementYearGroup {
  year: string;
  items: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_TEXT = {
  schoolName: 'SMA Nusa Cendekia',
  city: 'Pekalongan, Jawa Tengah',
  tagline: 'Berpikir Jernih, Berkarya Nyata',
  footerDisclaimer:
    'Ini adalah demo preview. SMA Nusa Cendekia adalah sekolah fiktif; foto (termasuk gambar buatan AI), nama, prestasi, dan artikel hanyalah contoh. Dibuat oleh Mizumoto Creative Studio.',
  demoWaNote:
    'Demo: tombol ini tersambung ke WhatsApp Mizumoto Creative Studio.',
  whatsappCta: 'Hubungi via WhatsApp',
  whatsappAriaLabel: 'Hubungi via WhatsApp (buka di tab baru)',
  openMenuAriaLabel: 'Buka menu navigasi',
  closeMenuAriaLabel: 'Tutup menu navigasi',
  homeAriaLabel: 'Kembali ke beranda SMA Nusa Cendekia',
  navAriaLabel: 'Navigasi utama',
  footerNavAriaLabel: 'Navigasi kaki halaman',
} as const;

export type NavMenuItem =
  | {
      type: 'link';
      id: string;
      to: string;
      label: string;
    }
  | {
      type: 'group';
      id: string;
      label: string;
      children: NavLinkItem[];
    };

export interface FooterLinkGroup {
  id: string;
  heading: string;
  links: NavLinkItem[];
}

export const NAV_MENU: NavMenuItem[] = [
  { type: 'link', id: 'beranda', to: '/', label: 'Beranda' },
  {
    type: 'group',
    id: 'tentang',
    label: 'Tentang',
    children: [
      { to: '/profil', label: 'Profil' },
      { to: '/guru', label: 'Guru dan Staf' },
      { to: '/prestasi', label: 'Prestasi' },
    ],
  },
  {
    type: 'group',
    id: 'akademik',
    label: 'Akademik',
    children: [
      { to: '/program', label: 'Program' },
      { to: '/ekstrakurikuler', label: 'Ekstrakurikuler' },
      { to: '/fasilitas', label: 'Fasilitas' },
    ],
  },
  { type: 'link', id: 'galeri', to: '/galeri', label: 'Galeri' },
  { type: 'link', id: 'berita', to: '/berita', label: 'Berita' },
  {
    type: 'group',
    id: 'pendaftaran',
    label: 'Pendaftaran',
    children: [
      { to: '/pendaftaran', label: 'Alur Pendaftaran' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  { type: 'link', id: 'kontak', to: '/kontak', label: 'Kontak' },
];

export const FOOTER_GROUPS: FooterLinkGroup[] = [
  {
    id: 'tentang',
    heading: 'Tentang',
    links: [
      { to: '/profil', label: 'Profil' },
      { to: '/guru', label: 'Guru dan Staf' },
      { to: '/prestasi', label: 'Prestasi' },
    ],
  },
  {
    id: 'akademik',
    heading: 'Akademik',
    links: [
      { to: '/program', label: 'Program' },
      { to: '/ekstrakurikuler', label: 'Ekstrakurikuler' },
      { to: '/fasilitas', label: 'Fasilitas' },
    ],
  },
  {
    id: 'informasi',
    heading: 'Informasi',
    links: [
      { to: '/', label: 'Beranda' },
      { to: '/galeri', label: 'Galeri' },
      { to: '/berita', label: 'Berita' },
      { to: '/pendaftaran', label: 'Alur Pendaftaran' },
      { to: '/faq', label: 'FAQ' },
      { to: '/kontak', label: 'Kontak' },
    ],
  },
];

export const HERO_CONTENT = {
  eyebrow: 'SMA Nusa Cendekia • Pekalongan',
  headline: 'Tempat siswa belajar berpikir jernih dan berkarya nyata',
  intro:
    'SMA swasta di Pekalongan dengan ruang kelas lega dan jumlah siswa terbatas, guru yang dekat dengan siswa, serta program yang menyiapkan langkah setelah lulus.',
  primaryCta: 'Hubungi via WhatsApp',
  secondaryCta: 'Lihat Program',
  image: '/images/hero.webp?v=2',
  imageAlt:
    'Suasana kegiatan belajar di ruang kelas SMA yang lega dan terang oleh cahaya jendela, terlihat seorang guru menjelaskan di depan papan tulis putih kepada para siswa yang duduk rapi',
  illustrationAriaLabel:
    'Ilustrasi geometris abstrak bertema pendidikan dan pertumbuhan siswa',
} as const;

export const ABOUT_CONTENT = {
  heading: 'Tentang Kami',
  text: 'SMA Nusa Cendekia adalah sekolah menengah atas swasta di Pekalongan. Kami percaya siswa belajar paling baik di kelas yang tidak terlalu ramai, bersama guru yang mengenal mereka satu per satu.',
  visionLabel: 'Visi Sekolah',
  vision:
    'Melahirkan lulusan yang berpikir jernih, berkarakter, dan siap berkarya di masyarakat.',
  stats: [
    { value: '2012', label: 'Mulai beroperasi' },
    { value: '24', label: 'Guru dan staf pengajar' },
    { value: 'Maks. 24', label: 'Siswa per kelas' },
  ] satisfies StatItem[],
} as const;

export const PROGRAMS_CONTENT = {
  heading: 'Program Pendidikan',
  intro:
    'Tiga fokus pembelajaran untuk membantu siswa membangun pemahaman, keterampilan, dan kebiasaan baik.',
  detailsLabel: 'Kegiatan utama',
  teaserCta: 'Lihat detail program',
  items: [
    {
      id: 'sains-teknologi',
      icon: 'science',
      title: 'Sains dan Teknologi',
      description:
        'Belajar lewat percobaan dan proyek, dari praktikum sampai pengenalan pemrograman.',
      details: [
        'Praktikum rutin di laboratorium',
        'Proyek sains dan pengenalan pemrograman',
        'Pendampingan persiapan kuliah di bidang sains dan teknik',
      ],
    },
    {
      id: 'bahasa-komunikasi',
      icon: 'language',
      title: 'Bahasa dan Komunikasi',
      description:
        'Melatih menulis, berdebat, dan presentasi dalam bahasa Indonesia dan Inggris.',
      details: [
        'Menulis esai dan artikel',
        'Debat dan presentasi',
        'Bahasa Inggris untuk percakapan dan akademik',
      ],
    },
    {
      id: 'kewirausahaan-karakter',
      icon: 'entrepreneurship',
      title: 'Kewirausahaan dan Karakter',
      description:
        'Proyek usaha kecil dan kegiatan kepemimpinan yang dikelola siswa.',
      details: [
        'Proyek usaha kecil setiap semester',
        'Kepemimpinan lewat organisasi siswa',
        'Kegiatan sosial di lingkungan sekitar',
      ],
    },
  ] satisfies ProgramItem[],
} as const;

export const FACILITIES_CONTENT = {
  heading: 'Fasilitas Sekolah',
  intro:
    'Ruang belajar yang sederhana, terawat, dan mendukung kegiatan harian siswa.',
  items: [
    {
      id: 'lab-ipa',
      icon: 'scienceLab',
      title: 'Laboratorium IPA',
      description: 'Praktikum dengan peralatan yang cukup untuk satu kelas.',
      detail:
        'Setiap kelompok mendapat meja kerja sendiri agar seluruh siswa bisa terlibat langsung dalam pengamatan.',
    },
    {
      id: 'lab-komputer',
      icon: 'computerLab',
      title: 'Laboratorium Komputer',
      description: 'Komputer untuk belajar pemrograman dan desain.',
      detail:
        'Perangkat dirawat secara berkala dan dipakai untuk tugas praktik, pengetikan laporan, serta pengenalan logika pemrograman.',
    },
    {
      id: 'perpustakaan',
      icon: 'library',
      title: 'Perpustakaan',
      description: 'Ruang baca yang tenang dengan koleksi buku dan referensi.',
      detail:
        'Area duduk ditata agar siswa dapat membaca mandiri maupun berdiskusi pelan dalam kelompok kecil.',
    },
    {
      id: 'lapangan-olahraga',
      icon: 'sportsField',
      title: 'Lapangan Olahraga',
      description: 'Lapangan serbaguna untuk olahraga dan upacara.',
      detail:
        'Permukaan lapangan dibersihkan rutin supaya aman digunakan untuk kegiatan pagi dan latihan kelas.',
    },
    {
      id: 'ruang-kelas',
      icon: 'classroom',
      title: 'Ruang Kelas Nyaman',
      description: 'Kelas dengan sirkulasi udara baik dan cahaya cukup.',
      detail:
        'Jumlah meja dibatasi untuk kelas kecil sehingga guru mudah menjangkau setiap siswa saat belajar.',
    },
    {
      id: 'ruang-ibadah',
      icon: 'prayerRoom',
      title: 'Ruang Ibadah',
      description: 'Tempat ibadah yang bersih dan mudah dijangkau.',
      detail:
        'Disediakan tempat wudu terpisah dan perlengkapan dasar agar siswa dapat beribadah dengan tenang.',
    },
  ] satisfies FacilityItem[],
} as const;

export const REGISTRATION_CONTENT = {
  heading: 'Alur Pendaftaran',
  intro:
    'Empat langkah sederhana untuk mengenal sekolah kami dan memulai proses pendaftaran.',
  steps: [
    {
      number: '1',
      title: 'Hubungi admin',
      description: 'Tanyakan informasi lewat WhatsApp.',
    },
    {
      number: '2',
      title: 'Kunjungi sekolah',
      description: 'Lihat fasilitas dan bertemu guru.',
    },
    {
      number: '3',
      title: 'Serahkan berkas',
      description:
        'Berkas diserahkan langsung di sekolah, tidak diunggah lewat website.',
    },
    {
      number: '4',
      title: 'Konfirmasi',
      description: 'Admin mengonfirmasi dan menjelaskan langkah berikutnya.',
    },
  ] satisfies RegistrationStep[],
  checklist: {
    heading: 'Berkas yang disiapkan',
    items: [
      'Fotokopi rapor terakhir',
      'Fotokopi akta kelahiran',
      'Fotokopi Kartu Keluarga',
      'Pas foto terbaru',
    ],
    resetLabel: 'Reset',
    progressSuffix: 'berkas siap',
    disclaimer:
      'Daftar ini hanya membantu Anda bersiap. Tidak ada data yang dikirim atau disimpan.',
    allReadyMessage:
      'Semua berkas sudah siap. Anda bisa membuat janji kunjungan di bawah.',
    note: 'Semua berkas diserahkan langsung di sekolah, tidak diunggah lewat website.',
    adminInfo: 'Jadwal dan biaya dijelaskan oleh admin lewat WhatsApp.',
  },
  visitForm: {
    heading: 'Buat Janji Kunjungan',
    intro:
      'Pilih hari dan jam kunjungan yang nyaman agar admin dapat menyiapkan pendampingan. Kami tidak meminta data anak pada formulir ini.',
    days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'] as const,
    times: ['08.00', '09.00', '10.00', '13.00', '14.00'] as const,
    maxNoteLength: 200,
    fields: {
      guardianName: {
        label: 'Nama orang tua / wali',
        placeholder: 'Masukkan nama lengkap Anda',
        requiredError: 'Mohon isi nama orang tua atau wali.',
      },
      day: {
        label: 'Hari kunjungan',
        requiredError: 'Mohon pilih hari kunjungan.',
      },
      time: {
        label: 'Jam kunjungan',
        placeholder: 'Pilih jam kunjungan',
        requiredError: 'Mohon pilih jam kunjungan.',
      },
      note: {
        label: 'Catatan (opsional)',
        placeholder: 'Contoh: ingin melihat laboratorium dan perpustakaan',
        maxLengthError: 'Catatan maksimal 200 karakter.',
      },
    },
    submitLabel: 'Buat Janji via WhatsApp',
    validityNote:
      'Janji kunjungan berlaku setelah admin mengonfirmasi lewat WhatsApp.',
  },
  helpfulLinks: {
    heading: 'Informasi Terkait',
    openLabel: 'Buka halaman',
    items: [
      {
        id: 'faq',
        title: 'Pertanyaan umum',
        description:
          'Lihat jawaban singkat seputar jadwal, berkas, jam layanan, dan kunjungan sekolah.',
        to: '/faq',
      },
      {
        id: 'tips',
        title: 'Tips untuk orang tua',
        description:
          'Lima pertanyaan sederhana untuk membantu keluarga memilih lingkungan belajar yang sesuai.',
        preferredArticleSlug: 'memilih-sma-yang-cocok',
        fallbackTo: '/berita',
      },
    ],
  },
} as const;

export const CONTACT_CONTENT = {
  heading: 'Kontak',
  intro:
    'Silakan hubungi kami untuk pertanyaan seputar kegiatan belajar, kunjungan sekolah, atau pendaftaran siswa baru.',
  addressLabel: 'Alamat',
  address:
    'Jl. Contoh Pendidikan No. 1, Pekalongan, Jawa Tengah (alamat fiktif untuk contoh)',
  hoursLabel: 'Jam Layanan',
  hours: 'Senin sampai Jumat, 07.30 sampai 15.00 WIB',
  emailLabel: 'Email',
  emailLine: 'Email: info@nusacendekia.example',
  emailNote: 'Contoh email bisnis yang disertakan di Paket Profesional.',
  whatsappCta: 'Hubungi via WhatsApp',
  formTitle: 'Kirim Pesan',
  fields: {
    name: {
      label: 'Nama',
      placeholder: 'Masukkan nama lengkap Anda',
      requiredError: 'Mohon isi nama Anda.',
    },
    whatsapp: {
      label: 'Nomor WhatsApp',
      placeholder: 'Contoh: 081234567890',
      requiredError: 'Mohon isi nomor WhatsApp Anda.',
      invalidError: 'Mohon masukkan nomor WhatsApp yang valid (minimal 8 digit).',
    },
    message: {
      label: 'Pesan',
      placeholder: 'Tuliskan pertanyaan atau kebutuhan Anda',
      requiredError: 'Mohon tuliskan pesan Anda.',
    },
  },
  submitLabel: 'Kirim Pesan',
  fallback: {
    notice:
      'Jika tab WhatsApp tidak terbuka otomatis, salin nomor berikut atau tekan tombol untuk membuka WhatsApp langsung.',
    copyLabel: 'Salin nomor',
    copiedLabel: 'Nomor disalin',
    openLinkLabel: 'Buka WhatsApp',
    copyError: 'Gagal menyalin otomatis. Silakan salin nomor di atas secara manual.',
  },
  map: {
    heading: 'Lokasi Sekolah',
    iframeTitle: 'Peta lokasi SMA Nusa Cendekia di Pekalongan, Jawa Tengah',
    placeholderText: 'Peta belum dipasang',
    placeholderHint:
      'Alamat lokasi ditampilkan di atas sebagai contoh wilayah Pekalongan, Jawa Tengah.',
    openMapsLabel: 'Buka di Google Maps',
    openMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pekalongan%2C+Jawa+Tengah',
  },
} as const;

export const PROFIL_PAGE = {
  title: 'Profil',
  intro: 'Mengenal perjalanan, arah, dan nilai yang kami pegang di SMA Nusa Cendekia.',
  historyHeading: 'Sejarah Singkat',
  history:
    'SMA Nusa Cendekia mulai beroperasi pada 2012 di Pekalongan. Dari beberapa kelas kecil, kami tumbuh dengan satu prinsip: siswa berkembang paling baik ketika gurunya mengenal mereka.',
  missionHeading: 'Misi',
  mission: [
    'Menyediakan kelas kecil agar setiap siswa mendapat perhatian guru.',
    'Membiasakan belajar lewat percobaan, proyek, dan diskusi.',
    'Menumbuhkan karakter melalui kegiatan yang dikelola siswa.',
  ],
  valuesHeading: 'Nilai Sekolah',
  values: [
    {
      title: 'Jujur',
      description: 'Menyampaikan fakta dan hasil kerja apa adanya.',
    },
    {
      title: 'Ingin tahu',
      description: 'Terbiasa bertanya, mencoba, dan mencari pemahaman yang utuh.',
    },
    {
      title: 'Peduli',
      description: 'Saling membantu dan menjaga kenyamanan lingkungan sekolah.',
    },
    {
      title: 'Bertanggung jawab',
      description: 'Menyelesaikan tugas tepat waktu dan siap menerima masukan.',
    },
  ] satisfies ValueItem[],
  principalWelcome: {
    heading: 'Sambutan Kepala Sekolah',
    initials: 'RW',
    name: 'Rahayu Wulandari, S.Pd., M.Pd.',
    role: 'Kepala Sekolah',
    photo: '/images/staff/01-rahayu.webp',
    photoAlt:
      'Potret fiktif buatan AI: Rahayu Wulandari, S.Pd., M.Pd., Kepala Sekolah',
    paragraphs: [
      'Selamat datang di SMA Nusa Cendekia. Kami percaya setiap siswa tumbuh dengan baik ketika belajar di ruang kelas yang tidak terlalu ramai. Di lingkungan yang hangat, guru dapat mengenal minat, kebiasaan belajar, serta kebutuhan setiap anak secara lebih dekat dan sabar.',
      'Selain mengasah pemahaman pelajaran, kami mengajak siswa berlatih berpikir jernih, bekerja sama, dan berani mencoba hal baru lewat proyek serta kegiatan sekolah. Jika Bapak dan Ibu ingin melihat suasana belajar kami secara langsung, silakan hubungi admin untuk menjadwalkan kunjungan. Kami siap menyambut dengan senang hati.',
    ],
    fictionalNote:
      'Foto dan nama pada halaman ini fiktif (gambar buatan AI) untuk contoh tampilan.',
    expandPhotoLabel: 'Perbesar foto',
    expandPhotoAriaLabel:
      'Tampilkan foto Rahayu Wulandari, S.Pd., M.Pd. dalam layar penuh',
    viewerAriaLabel: 'Foto profil Kepala Sekolah layar penuh',
    closeViewerLabel: 'Tutup foto layar penuh',
  },
} as const;

export const BERANDA_GALLERY_TEASER = {
  heading: 'Sekilas Lingkungan Sekolah',
  intro: 'Lihat gambaran ruang belajar dan fasilitas harian siswa kami.',
  cta: 'Lihat galeri',
} as const;

export const BERANDA_CTA = {
  heading: 'Ingin melihat sekolah langsung? Hubungi admin lewat WhatsApp.',
  buttonLabel: 'Hubungi via WhatsApp',
} as const;

export const GALERI_PAGE = {
  title: 'Galeri',
  intro:
    'Dokumentasi ruang belajar, fasilitas, dan lingkungan SMA Nusa Cendekia di Pekalongan.',
  aiIllustrationNote:
    'Gambar pada halaman ini adalah ilustrasi buatan AI untuk contoh tampilan.',
  missingPhotoLabel: 'Foto belum tersedia',
  viewerAriaLabel: 'Penampil foto galeri',
  prevLabel: 'Foto sebelumnya',
  nextLabel: 'Foto berikutnya',
  closeLabel: 'Tutup penampil foto',
  openItemPrefix: 'Lihat foto',
  items: [
    {
      id: 'gedung',
      thumb: '/images/gallery/thumb/01-gedung.webp',
      full: '/images/gallery/01-gedung.webp',
      width: 600,
      height: 450,
      alt: 'Gedung sekolah dilihat dari depan',
      caption: 'Gedung Utama',
    },
    {
      id: 'kelas',
      thumb: '/images/gallery/thumb/02-kelas.webp',
      full: '/images/gallery/02-kelas.webp',
      width: 600,
      height: 450,
      alt: 'Ruang kelas dengan meja dan kursi tertata',
      caption: 'Ruang Kelas',
    },
    {
      id: 'lab-ipa',
      thumb: '/images/gallery/thumb/03-lab-ipa.webp',
      full: '/images/gallery/03-lab-ipa.webp',
      width: 600,
      height: 450,
      alt: 'Laboratorium IPA dengan meja praktikum',
      caption: 'Laboratorium IPA',
    },
    {
      id: 'lab-komputer',
      thumb: '/images/gallery/thumb/04-lab-komputer.webp',
      full: '/images/gallery/04-lab-komputer.webp',
      width: 600,
      height: 450,
      alt: 'Laboratorium komputer dengan deretan komputer',
      caption: 'Laboratorium Komputer',
    },
    {
      id: 'perpustakaan',
      thumb: '/images/gallery/thumb/05-perpustakaan.webp',
      full: '/images/gallery/05-perpustakaan.webp',
      width: 600,
      height: 450,
      alt: 'Rak buku dan meja baca di perpustakaan',
      caption: 'Perpustakaan',
    },
    {
      id: 'lapangan',
      thumb: '/images/gallery/thumb/06-lapangan.webp',
      full: '/images/gallery/06-lapangan.webp',
      width: 600,
      height: 450,
      alt: 'Lapangan olahraga di halaman sekolah',
      caption: 'Lapangan Olahraga',
    },
    {
      id: 'ruang-ibadah',
      thumb: '/images/gallery/thumb/07-ruang-ibadah.webp',
      full: '/images/gallery/07-ruang-ibadah.webp',
      width: 600,
      height: 450,
      alt: 'Ruang ibadah yang bersih dan rapi',
      caption: 'Ruang Ibadah',
    },
    {
      id: 'taman',
      thumb: '/images/gallery/thumb/08-taman.webp',
      full: '/images/gallery/08-taman.webp',
      width: 600,
      height: 450,
      alt: 'Area duduk di taman sekolah',
      caption: 'Taman Sekolah',
    },
    {
      id: 'koridor',
      thumb: '/images/gallery/thumb/09-koridor.webp',
      full: '/images/gallery/09-koridor.webp',
      width: 600,
      height: 450,
      alt: 'Koridor sekolah yang terang',
      caption: 'Koridor Sekolah',
    },
  ] satisfies GalleryItem[],
} as const;

export const NOT_FOUND_CONTENT = {
  code: '404',
  title: 'Halaman Tidak Ditemukan',
  description: 'Alamat halaman yang Anda buka tidak tersedia atau telah dipindahkan.',
  backLabel: 'Kembali ke Beranda',
} as const;

export const PAGE_META = {
  beranda: {
    pageName: 'Beranda',
    path: '/',
    description:
      'SMA Nusa Cendekia adalah SMA swasta di Pekalongan dengan kelas kecil, program terarah, dan pendampingan siswa. Hubungi kami lewat WhatsApp.',
  },
  profil: {
    pageName: 'Profil',
    path: '/profil',
    description:
      'Mengenal sejarah singkat, visi, misi, dan empat nilai utama SMA Nusa Cendekia di Pekalongan yang mengutamakan perhatian guru di kelas kecil.',
  },
  program: {
    pageName: 'Program',
    path: '/program',
    description:
      'Tiga program pembelajaran SMA Nusa Cendekia di Pekalongan: Sains dan Teknologi, Bahasa dan Komunikasi, serta Kewirausahaan dan Karakter siswa.',
  },
  ekstrakurikuler: {
    pageName: 'Ekstrakurikuler',
    path: '/ekstrakurikuler',
    description:
      'Delapan kegiatan ekstrakurikuler SMA Nusa Cendekia di Pekalongan mencakup olahraga, seni, akademik, dan kepemimpinan lengkap dengan jadwal harian.',
  },
  fasilitas: {
    pageName: 'Fasilitas',
    path: '/fasilitas',
    description:
      'Fasilitas SMA Nusa Cendekia di Pekalongan meliputi laboratorium IPA dan komputer, perpustakaan, lapangan olahraga, ruang kelas, dan ibadah.',
  },
  galeri: {
    pageName: 'Galeri',
    path: '/galeri',
    description:
      'Kumpulan foto dokumentasi gedung, ruang kelas, laboratorium, perpustakaan, lapangan olahraga, ruang ibadah, taman, dan koridor sekolah kami.',
  },
  guru: {
    pageName: 'Guru dan Staf',
    path: '/guru',
    description:
      'Profil kepala sekolah serta guru dan staf pengajar fiktif SMA Nusa Cendekia di Pekalongan yang mendampingi kegiatan belajar siswa di kelas kecil.',
  },
  prestasi: {
    pageName: 'Prestasi',
    path: '/prestasi',
    description:
      'Contoh linimasa prestasi fiktif siswa SMA Nusa Cendekia dari tahun 2024 hingga 2026 sebagai gambaran tampilan capaian pada website sekolah.',
  },
  pendaftaran: {
    pageName: 'Pendaftaran',
    path: '/pendaftaran',
    description:
      'Alur pendaftaran siswa baru SMA Nusa Cendekia di Pekalongan beserta daftar berkas yang disiapkan untuk diserahkan langsung di sekolah kami.',
  },
  faq: {
    pageName: 'FAQ',
    path: '/faq',
    description:
      'Pertanyaan yang sering diajukan seputar jadwal pendaftaran, berkas, kunjungan sekolah, siswa pindahan, jam layanan, dan cara menghubungi admin.',
  },
  kontak: {
    pageName: 'Kontak',
    path: '/kontak',
    description:
      'Hubungi admin SMA Nusa Cendekia di Pekalongan melalui formulir pesan atau WhatsApp, lengkap dengan alamat sekolah dan jam layanan harian.',
  },
  berita: {
    pageName: 'Berita',
    path: '/berita',
    description:
      'Artikel dan catatan singkat seputar tips belajar, kegiatan siswa, serta info sekolah SMA Nusa Cendekia di Pekalongan dengan saringan kategori.',
  },
  notFound: {
    pageName: 'Halaman Tidak Ditemukan',
    path: '/404',
    description:
      'Halaman yang Anda cari di website contoh SMA Nusa Cendekia tidak ditemukan. Silakan kembali ke beranda untuk melihat informasi sekolah kami.',
  },
} as const;

export const GURU_PAGE = {
  title: 'Guru dan Staf',
  intro:
    'Para pendidik dan tenaga kependidikan yang mendampingi siswa belajar setiap hari di kelas kecil yang hangat.',
  fictionalNote:
    'Foto dan nama pada halaman ini fiktif (gambar buatan AI) untuk contoh tampilan.',
  items: [
    {
      id: 'rahayu-wulandari',
      initials: 'RW',
      name: 'Rahayu Wulandari, S.Pd., M.Pd.',
      role: 'Kepala Sekolah',
      description:
        'Memimpin arah pembelajaran dan mendampingi koordinasi guru serta orang tua siswa.',
      avatarTone: 'primary',
      photo: '/images/staff/01-rahayu.webp',
      photoAlt:
        'Potret fiktif buatan AI: Rahayu Wulandari, S.Pd., M.Pd., Kepala Sekolah',
    },
    {
      id: 'dimas-prasetyo',
      initials: 'DP',
      name: 'Dimas Prasetyo, S.Pd.',
      role: 'Guru Matematika',
      description:
        'Membantu siswa memahami konsep hitungan lewat latihan bertahap dan diskusi kelas.',
      avatarTone: 'accent',
      photo: '/images/staff/02-dimas.webp',
      photoAlt:
        'Potret fiktif buatan AI: Dimas Prasetyo, S.Pd., Guru Matematika',
    },
    {
      id: 'intan-maharani',
      initials: 'IM',
      name: 'Intan Maharani, S.Pd.',
      role: 'Guru Bahasa Indonesia',
      description:
        'Membimbing siswa menulis esai yang runtut, membaca kritis, dan berani berpresentasi.',
      avatarTone: 'primary',
      photo: '/images/staff/03-intan.webp',
      photoAlt:
        'Potret fiktif buatan AI: Intan Maharani, S.Pd., Guru Bahasa Indonesia',
    },
    {
      id: 'fajar-nugroho',
      initials: 'FN',
      name: 'Fajar Nugroho, S.Si.',
      role: 'Guru Fisika',
      description:
        'Mengajak siswa menghubungkan rumus dengan percobaan sederhana di laboratorium.',
      avatarTone: 'accent',
      photo: '/images/staff/04-fajar.webp',
      photoAlt:
        'Potret fiktif buatan AI: Fajar Nugroho, S.Si., Guru Fisika',
    },
    {
      id: 'lestari-ayu',
      initials: 'LA',
      name: 'Lestari Ayu, S.Pd.',
      role: 'Guru Bahasa Inggris',
      description:
        'Melatih percakapan harian dan pemahaman bacaan akademik dalam suasana santai.',
      avatarTone: 'primary',
      photo: '/images/staff/05-lestari.webp',
      photoAlt:
        'Potret fiktif buatan AI: Lestari Ayu, S.Pd., Guru Bahasa Inggris',
    },
    {
      id: 'yoga-pratama',
      initials: 'YP',
      name: 'Yoga Pratama, S.Kom.',
      role: 'Guru Informatika',
      description:
        'Mengenalkan logika pemrograman, literasi digital, dan dasar perancangan karya web.',
      avatarTone: 'accent',
      photo: '/images/staff/06-yoga.webp',
      photoAlt:
        'Potret fiktif buatan AI: Yoga Pratama, S.Kom., Guru Informatika',
    },
    {
      id: 'sekar-ningrum',
      initials: 'SN',
      name: 'Sekar Ningrum, S.E.',
      role: 'Guru Ekonomi dan Kewirausahaan',
      description:
        'Mendampingi siswa menyusun proyek usaha kecil dan mencatat anggaran sederhana.',
      avatarTone: 'primary',
      photo: '/images/staff/07-sekar.webp',
      photoAlt:
        'Potret fiktif buatan AI: Sekar Ningrum, S.E., Guru Ekonomi dan Kewirausahaan',
    },
    {
      id: 'rudi-hartono',
      initials: 'RH',
      name: 'Rudi Hartono, S.Pd.',
      role: 'Guru Pendidikan Jasmani',
      description:
        'Menjaga kebiasaan aktif bergerak, kebugaran, dan sportivitas dalam kegiatan lapangan.',
      avatarTone: 'accent',
      photo: '/images/staff/08-rudi.webp',
      photoAlt:
        'Potret fiktif buatan AI: Rudi Hartono, S.Pd., Guru Pendidikan Jasmani',
    },
    {
      id: 'maya-safitri',
      initials: 'MS',
      name: 'Maya Safitri, S.Pd.',
      role: 'Guru Bimbingan Konseling',
      description:
        'Menjadi teman diskusi siswa seputar kebiasaan belajar, pergaulan, dan rencana setelah lulus.',
      avatarTone: 'primary',
      photo: '/images/staff/09-maya.webp',
      photoAlt:
        'Potret fiktif buatan AI: Maya Safitri, S.Pd., Guru Bimbingan Konseling',
    },
  ] satisfies StaffMember[],
} as const;

export const EKSTRAKURIKULER_PAGE = {
  title: 'Ekstrakurikuler',
  intro:
    'Pilihan kegiatan di luar jam pelajaran untuk menyalurkan minat, membangun kebiasaan baik, dan melatih kerja sama siswa.',
  filterAriaLabel: 'Filter kategori ekstrakurikuler',
  dayLabel: 'Jadwal',
  categories: [
    'Semua',
    'Olahraga',
    'Seni',
    'Akademik',
    'Kepemimpinan',
  ] satisfies ExtracurricularCategory[],
  emptyMessage: 'Belum ada kegiatan pada kategori ini.',
  items: [
    {
      id: 'pramuka',
      icon: 'scout',
      name: 'Pramuka',
      day: 'Jumat',
      category: 'Kepemimpinan',
      description:
        'Melatih kemandirian, kerja sama tim, dan kepedulian lewat kegiatan lapangan.',
    },
    {
      id: 'basket',
      icon: 'basketball',
      name: 'Basket',
      day: 'Selasa',
      category: 'Olahraga',
      description:
        'Latihan teknik dasar, kekompakan tim, dan kebugaran rutin di lapangan sekolah.',
    },
    {
      id: 'futsal',
      icon: 'futsal',
      name: 'Futsal',
      day: 'Rabu',
      category: 'Olahraga',
      description:
        'Mengasah kelincahan, strategi permainan, dan sportivitas antar siswa.',
    },
    {
      id: 'paduan-suara',
      icon: 'choir',
      name: 'Paduan Suara',
      day: 'Kamis',
      category: 'Seni',
      description:
        'Belajar teknik vokal bersama dan membawakan lagu pada acara internal sekolah.',
    },
    {
      id: 'robotik-pemrograman',
      icon: 'robotics',
      name: 'Robotik dan Pemrograman',
      day: 'Senin',
      category: 'Akademik',
      description:
        'Mengenal logika pemrograman serta merakit proyek elektronik sederhana secara berkelompok.',
    },
    {
      id: 'jurnalistik',
      icon: 'journalism',
      name: 'Jurnalistik',
      day: 'Rabu',
      category: 'Akademik',
      description:
        'Berlatih meliput kegiatan sekolah, menulis artikel singkat, dan mengelola buletin.',
    },
    {
      id: 'kewirausahaan-siswa',
      icon: 'entrepreneur',
      name: 'Kewirausahaan Siswa',
      day: 'Kamis',
      category: 'Kepemimpinan',
      description:
        'Merencanakan ide usaha kecil, mengatur anggaran sederhana, dan berlatih presentasi.',
    },
    {
      id: 'seni-rupa',
      icon: 'art',
      name: 'Seni Rupa',
      day: 'Selasa',
      category: 'Seni',
      description:
        'Mengeksplorasi menggambar, melukis, dan kerajinan tangan di ruang kreatif sekolah.',
    },
  ] satisfies ExtracurricularItem[],
} as const;

export const PRESTASI_PAGE = {
  title: 'Prestasi',
  intro:
    'Gambaran catatan partisipasi dan pencapaian siswa dalam kegiatan akademik, olahraga, seni, serta kewirausahaan.',
  sampleBanner:
    'Contoh isi: prestasi pada halaman ini fiktif. Pada situs klien, bagian ini diisi data asli sekolah.',
  timeline: [
    {
      year: '2026',
      items: [
        'Juara 2 Lomba Debat Antar-SMA Tingkat Kota',
        'Finalis Lomba Karya Ilmiah Remaja Tingkat Kabupaten',
      ],
    },
    {
      year: '2025',
      items: [
        'Juara 1 Lomba Basket Antar-SMA Tingkat Kota',
        'Juara 3 Lomba Paduan Suara Tingkat Kota',
      ],
    },
    {
      year: '2024',
      items: [
        'Juara 1 Pameran Produk Kewirausahaan Pelajar Tingkat Kota',
        'Peserta Kompetisi Robotik Pelajar Tingkat Provinsi',
      ],
    },
  ] satisfies AchievementYearGroup[],
} as const;

const checklistItems = REGISTRATION_CONTENT.checklist.items;
const checklistSentence = `Berkas yang perlu disiapkan adalah ${checklistItems
  .slice(0, -1)
  .map((item) => item.toLowerCase())
  .join(', ')}, dan ${checklistItems[checklistItems.length - 1].toLowerCase()}.`;

export const FAQ_PAGE = {
  title: 'FAQ',
  intro:
    'Jawaban singkat atas pertanyaan yang paling sering disampaikan orang tua dan calon siswa.',
  items: [
    {
      id: 'kapan-pendaftaran',
      question: 'Kapan pendaftaran dibuka?',
      answer: 'Jadwal pendaftaran dijelaskan oleh admin lewat WhatsApp.',
    },
    {
      id: 'biaya-sekolah',
      question: 'Berapa biaya sekolah?',
      answer: 'Rincian biaya dijelaskan oleh admin lewat WhatsApp.',
    },
    {
      id: 'kunjungan',
      question: 'Bolehkah berkunjung sebelum mendaftar?',
      answer: 'Boleh. Hubungi admin untuk membuat janji kunjungan.',
    },
    {
      id: 'berkas-disiapkan',
      question: 'Berkas apa yang perlu disiapkan?',
      answer: checklistSentence,
    },
    {
      id: 'unggah-berkas',
      question: 'Apakah berkas diunggah lewat website?',
      answer: 'Tidak. Semua berkas diserahkan langsung di sekolah.',
    },
    {
      id: 'siswa-pindahan',
      question: 'Apakah menerima siswa pindahan?',
      answer: 'Silakan tanyakan kepada admin lewat WhatsApp.',
    },
    {
      id: 'jam-layanan',
      question: 'Apa jam layanan admin?',
      answer: CONTACT_CONTENT.hours,
    },
    {
      id: 'cara-menghubungi',
      question: 'Bagaimana cara menghubungi sekolah?',
      answer: 'Lewat tombol WhatsApp atau formulir di halaman Kontak.',
    },
  ] satisfies FaqItem[],
} as const;

export const BERITA_PAGE = {
  title: 'Berita',
  intro:
    'Kumpulan catatan ringan seputar tips belajar, kegiatan siswa, dan informasi lingkungan SMA Nusa Cendekia.',
  fictionalNote:
    'Foto dan nama pada halaman ini fiktif (gambar buatan AI) untuk contoh tampilan.',
  filterAriaLabel: 'Filter kategori berita',
  readingTimeSuffix: 'menit baca',
  backToListLabel: 'Kembali ke Berita',
  ctaHeading: 'Ada pertanyaan? Hubungi admin lewat WhatsApp.',
  ctaButtonLabel: 'Hubungi via WhatsApp',
  relatedHeading: 'Artikel Terkait',
} as const;

export const BERANDA_BERITA_TEASER = {
  heading: 'Berita Terbaru',
  intro:
    'Baca tulisan singkat seputar kegiatan siswa, tips belajar, dan keseharian sekolah kami.',
  cta: 'Lihat semua berita',
} as const;



