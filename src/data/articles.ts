export type ArticleCategory = 'Tips Belajar' | 'Kegiatan' | 'Info Sekolah';

export type ArticleFilterCategory = 'Semua' | ArticleCategory;

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'h2'; text: string };

export interface ArticleCoverData {
  thumb: string;
  full: string;
  alt: string;
}

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  date: string;
  excerpt: string;
  cover?: ArticleCoverData;
  body: ArticleBlock[];
}

export const ARTICLE_CATEGORIES: ArticleFilterCategory[] = [
  'Semua',
  'Tips Belajar',
  'Kegiatan',
  'Info Sekolah',
];

export const ARTICLES: Article[] = [
  {
    slug: 'lima-kebiasaan-belajar-efektif',
    title: 'Lima Kebiasaan Sederhana agar Belajar Lebih Efektif',
    category: 'Tips Belajar',
    date: '2026-11-10',
    excerpt:
      'Belajar yang nyaman tidak harus dilakukan berjam-jam sekaligus. Beberapa kebiasaan ringan di rumah dapat membantu siswa memahami materi lebih tenang.',
    cover: {
      thumb: '/images/articles/thumb/lima-kebiasaan-belajar-efektif.webp',
      full: '/images/articles/lima-kebiasaan-belajar-efektif.webp',
      alt: 'Ilustrasi buatan AI: meja belajar kayu rapi di dekat jendela dengan buku catatan terbuka kosong, pensil, dan tanaman kecil dalam cahaya pagi',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Banyak siswa merasa kewalahan ketika harus mengulang seluruh materi pelajaran sekaligus. Padahal, kebiasaan belajar sehari-hari yang ringan justru lebih mudah dijaga dalam jangka panjang. Anda dan anak dapat mencoba memulainya dari langkah sederhana yang sesuai dengan rutinitas keluarga di rumah.',
      },
      {
        type: 'h2',
        text: '1. Siapkan jadwal singkat yang tetap',
      },
      {
        type: 'paragraph',
        text: 'Pilih satu waktu yang sama setiap sore atau malam untuk membuka catatan sekolah. Tidak perlu langsung lama, cukup mulai dari sesi belajar yang terasa nyaman lalu beri jeda istirahat singkat. Jadwal yang teratur membantu pikiran bersiap tanpa harus selalu menunggu pengingat dari orang tua.',
      },
      {
        type: 'h2',
        text: '2. Rangkum dengan bahasa sendiri',
      },
      {
        type: 'paragraph',
        text: 'Membaca ulang halaman buku berulang kali sering membuat siswa cepat bosan. Coba ajak anak menutup buku sebentar, lalu menuliskan kembali inti pelajaran dengan kalimatnya sendiri. Cara ini membantu siswa mengetahui bagian mana yang sudah dipahami dan bagian mana yang masih perlu ditanyakan kepada guru.',
      },
      {
        type: 'h2',
        text: '3. Rapikan meja dan jauhkan gangguan',
      },
      {
        type: 'paragraph',
        text: 'Meja belajar yang hanya berisi buku yang sedang dipakai membantu perhatian tidak mudah terpecah. Letakkan ponsel di tempat yang tidak terjangkau sementara waktu sampai satu sesi selesai. Pencahayaan yang terang dan posisi duduk yang nyaman juga membuat belajar terasa lebih menyenangkan.',
      },
      {
        type: 'h2',
        text: '4. Berani bertanya ketika bingung',
      },
      {
        type: 'paragraph',
        text: 'Membuat daftar pertanyaan kecil saat belajar di rumah adalah kebiasaan yang sangat membantu. Ketika pelajaran berikutnya dimulai, siswa tinggal mengangkat tangan untuk memastikan pemahaman yang belum jelas. Bertanya bukan tanda kurang mampu, melainkan bagian wajar dari proses belajar.',
      },
      {
        type: 'h2',
        text: '5. Akhiri dengan persiapan esok hari',
      },
      {
        type: 'paragraph',
        text: 'Sebelum beristirahat malam, luangkan beberapa menit untuk merapikan tas sesuai jadwal pelajaran esok hari. Pagi pun berjalan lebih tenang karena tidak ada buku atau tugas yang tertinggal di rumah. Dengan langkah kecil yang konsisten, belajar dapat menjadi bagian harian yang lebih ringan.',
      },
    ],
  },
  {
    slug: 'proyek-kewirausahaan-siswa',
    title: 'Mengenal Proyek Kewirausahaan Siswa di Nusa Cendekia',
    category: 'Kegiatan',
    date: '2026-10-22',
    excerpt:
      'Setiap semester siswa bekerja dalam kelompok kecil untuk merancang ide usaha sederhana, mulai dari perencanaan hingga berbagi pengalaman saat pameran sekolah.',
    cover: {
      thumb: '/images/articles/thumb/proyek-kewirausahaan-siswa.webp',
      full: '/images/articles/proyek-kewirausahaan-siswa.webp',
      alt: 'Ilustrasi buatan AI: meja kerja kayu berisi perlengkapan pembuatan kerajinan seperti tas kanvas yang sedang dilukis, kuas, gunting, tali rami, pot tanaman kecil, dan label kertas kosong',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Di SMA Nusa Cendekia, belajar kewirausahaan tidak berhenti pada catatan di dalam buku tulis. Melalui proyek semesteran, siswa diajak mencoba langkah dasar mengelola ide usaha kecil bersama teman sekelompok. Tujuannya sederhana: melatih tanggung jawab, kerja sama, dan keberanian mempresentasikan hasil karya.',
      },
      {
        type: 'h2',
        text: 'Memulai dari masalah sehari-hari',
      },
      {
        type: 'paragraph',
        text: 'Pada minggu-minggu awal, setiap kelompok berdiskusi untuk mengamati kebutuhan sederhana di lingkungan sekolah maupun rumah. Ada siswa yang memilih membuat makanan ringan rumahan, ada pula yang merancang barang kerajinan berguna. Guru mendampingi proses berdiskusi agar ide yang dipilih tetap realistis dan mudah dikerjakan bersama.',
      },
      {
        type: 'h2',
        text: 'Menyusun rencana dan berbagi peran',
      },
      {
        type: 'paragraph',
        text: 'Setelah ide disepakati, siswa belajar membagi tugas secara adil sesuai minat masing-masing. Ada yang mencatat bahan dan pengeluaran sederhana, menyiapkan tampilan kemasan, serta menyusun kalimat promosi yang jujur dan sopan. Pembagian peran ini mengajarkan bahwa setiap bagian kecil dalam tim sama pentingnya.',
      },
      {
        type: 'h2',
        text: 'Berlatih bercerita di depan pengunjung',
      },
      {
        type: 'paragraph',
        text: 'Menjelang akhir semester, sekolah mengadakan hari pameran kecil untuk menampilkan karya seluruh kelompok. Siswa belajar menyapa pengunjung dengan ramah, menjelaskan cara pembuatan produk, dan menjawab pertanyaan dengan tenang. Momen ini sering menjadi pengalaman pertama bagi siswa untuk menyampaikan gagasan secara langsung kepada orang lain, termasuk guru, teman lintas kelas, dan orang tua yang hadir.',
      },
      {
        type: 'h2',
        text: 'Refleksi setelah kegiatan selesai',
      },
      {
        type: 'paragraph',
        text: 'Bagian terpenting dari proyek ini justru berlangsung setelah pameran berakhir. Setiap kelompok diajak berdiskusi mengenai hal yang berjalan lancar, kendala yang muncul, dan apa yang ingin diperbaiki di kesempatan berikutnya. Catatan singkat tersebut biasanya disimpan sebagai bekal saat siswa mengerjakan proyek baru di semester mendatang. Lewat kebiasaan refleksi, siswa belajar menghargai proses kerja keras dan menerima masukan dengan terbuka.',
      },
    ],
  },
  {
    slug: 'memilih-sma-yang-cocok',
    title:
      'Cara Memilih SMA yang Cocok untuk Anak: Lima Pertanyaan untuk Orang Tua',
    category: 'Info Sekolah',
    date: '2026-10-05',
    excerpt:
      'Memilih jenjang SMA adalah langkah penting bagi keluarga. Lima pertanyaan ringan ini dapat membantu orang tua menilai lingkungan belajar yang sesuai bagi anak.',
    cover: {
      thumb: '/images/articles/thumb/memilih-sma-yang-cocok.webp',
      full: '/images/articles/memilih-sma-yang-cocok.webp',
      alt: 'Ilustrasi buatan AI: gerbang masuk sekolah dan jalur pejalan kaki rapi di halaman hijau berpohon dengan papan nama kosong di bawah langit pagi',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Saat anak mendekati akhir masa SMP, orang tua sering dihadapkan pada banyak pilihan sekolah. Setiap keluarga tentu memiliki pertimbangan yang berbeda, mulai dari jarak tempuh hingga suasana belajar harian. Anda dapat menggunakan lima pertanyaan sederhana berikut sebagai bahan obrolan santai bersama anak.',
      },
      {
        type: 'h2',
        text: '1. Bagaimana suasana ruang kelasnya?',
      },
      {
        type: 'paragraph',
        text: 'Perhatikan apakah lingkungan belajar terasa tenang, bersih, dan ramah bagi siswa untuk bertanya. Ada anak yang nyaman di kelas ramai, tetapi banyak juga yang lebih mudah fokus di ruang kelas yang lebih lega. Mengunjungi sekolah secara langsung membantu Anda merasakan suasananya dengan lebih jernih.',
      },
      {
        type: 'h2',
        text: '2. Seberapa dekat komunikasi antara guru dan keluarga?',
      },
      {
        type: 'paragraph',
        text: 'Perkembangan remaja berjalan jauh lebih nyaman ketika orang tua dan sekolah saling terbuka. Tanyakan bagaimana cara guru menyampaikan kabar belajar siswa atau bagaimana prosedur bila Anda ingin berdiskusi. Komunikasi yang hangat membuat kendala kecil dapat dibahas lebih awal.',
      },
      {
        type: 'h2',
        text: '3. Apakah kegiatan di luar kelas sesuai minat anak?',
      },
      {
        type: 'paragraph',
        text: 'Masa SMA adalah waktu yang baik bagi siswa untuk mencoba hal baru di bidang olahraga, seni, akademik, maupun kepemimpinan. Ajak anak melihat daftar ekstrakurikuler yang tersedia dan tanyakan mana yang membuatnya bersemangat. Kegiatan yang disukai membantu siswa betah menjalani hari sekolah.',
      },
      {
        type: 'h2',
        text: '4. Bagaimana jarak dan waktu tempuh setiap hari?',
      },
      {
        type: 'paragraph',
        text: 'Perjalanan yang terlalu jauh dan melelahkan dapat mengurangi waktu istirahat anak di rumah. Pertimbangkan jalur yang aman dan realistis untuk dilalui setiap pagi serta sore hari. Keseimbangan antara waktu belajar, kegiatan, dan istirahat bersama keluarga sangat berarti.',
      },
      {
        type: 'h2',
        text: '5. Apakah anak merasa nyaman saat berkunjung?',
      },
      {
        type: 'paragraph',
        text: 'Setelah melihat fasilitas dan berbicara dengan pihak sekolah, dengarkan pendapat anak Anda sendiri. Tanyakan apa yang ia suka dan apakah ia membayangkan dirinya belajar di sana. Ketika pilihan dibuat bersama, anak biasanya melangkah ke jenjang baru dengan hati yang lebih siap.',
      },
    ],
  },
  {
    slug: 'kelas-kecil-dan-percaya-diri',
    title: 'Mengapa Kami Memilih Kelas Kecil',
    category: 'Info Sekolah',
    date: '2026-09-18',
    excerpt:
      'Sejak awal berdiri, SMA Nusa Cendekia memilih membatasi jumlah siswa per kelas. Ini pandangan kami mengenai suasana belajar yang lebih dekat dan hangat.',
    cover: {
      thumb: '/images/articles/thumb/kelas-kecil-dan-percaya-diri.webp',
      full: '/images/articles/kelas-kecil-dan-percaya-diri.webp',
      alt: 'Ilustrasi buatan AI: ruang kelas kecil kosong dengan sekitar dua belas meja kayu tertata setengah lingkaran menghadap papan tulis putih bersih',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Salah satu hal yang paling sering ditanyakan orang tua saat berkunjung adalah mengapa ruang kelas di SMA Nusa Cendekia tidak diisi terlalu banyak meja. Bagi kami, keputusan ini bukan soal gaya, melainkan cara kami menjalankan prinsip belajar yang ingin kami rawat setiap hari.',
      },
      {
        type: 'h2',
        text: 'Mengenal kebiasaan setiap siswa',
      },
      {
        type: 'paragraph',
        text: 'Menurut pengalaman kami, guru lebih mudah mengingat gaya belajar dan karakter siswa ketika jumlahnya terbatas di satu ruangan. Guru dapat segera menyadari bila seorang siswa terlihat ragu saat mengerjakan latihan atau justru sudah siap mencoba tantangan tambahan. Perhatian kecil seperti ini membantu proses belajar terasa lebih manusiawi.',
      },
      {
        type: 'h2',
        text: 'Ruang untuk bertanya tanpa canggung',
      },
      {
        type: 'paragraph',
        text: 'Di kelas yang tidak terlalu padat, suasana diskusi biasanya berjalan lebih akrab dan tidak menegangkan. Siswa yang awalnya pendiam pun pelan-pelan mendapat giliran untuk menyampaikan pendapat atau mengajukan pertanyaan. Kami percaya keberanian berbicara tumbuh paling alami ketika siswa merasa didengarkan dengan sabar.',
      },
      {
        type: 'h2',
        text: 'Praktik dan kerja kelompok lebih tertata',
      },
      {
        type: 'paragraph',
        text: 'Saat kegiatan praktikum di laboratorium atau proyek bersama di kelas, setiap anggota kelompok dapat kebagian peran yang nyata. Tidak ada siswa yang sekadar duduk menonton dari belakang karena tempat kerja yang sempit. Guru juga bisa berkeliling mendampingi setiap kelompok dengan lebih leluasa sehingga pertanyaan teknis langsung terjawab saat kegiatan berlangsung.',
      },
      {
        type: 'h2',
        text: 'Undangan untuk melihat langsung',
      },
      {
        type: 'paragraph',
        text: 'Tentu setiap sekolah memiliki cara dan keunggulannya masing-masing dalam mendampingi siswa. Bagi kami, kelas kecil adalah pilihan yang paling sejalan dengan lingkungan belajar hangat yang ingin kami bangun. Orang tua pun lebih mudah berdiskusi dengan guru wali mengenai keseharian anak di kelas. Jika Anda ingin melihat langsung penataan ruang kelas kami, silakan hubungi admin untuk berkunjung pada hari layanan sekolah.',
      },
    ],
  },
  {
    slug: 'hari-pertama-di-sma',
    title: 'Tips Menyiapkan Hari Pertama di SMA',
    category: 'Tips Belajar',
    date: '2026-08-12',
    excerpt:
      'Memasuki sekolah baru sering menghadirkan rasa senang sekaligus gugup. Beberapa persiapan sederhana sejak beberapa hari sebelumnya dapat membuat pagi pertama lebih tenang.',
    cover: {
      thumb: '/images/articles/thumb/hari-pertama-di-sma.webp',
      full: '/images/articles/hari-pertama-di-sma.webp',
      alt: 'Ilustrasi buatan AI: tas punggung sekolah, kemeja putih terlipat rapi, dan sepasang sepatu sekolah hitam di atas bangku kayu',
    },
    body: [
      {
        type: 'paragraph',
        text: 'Hari pertama di SMA selalu menjadi kenangan tersendiri bagi siswa dan orang tua. Wajar sekali jika anak merasa bersemangat sekaligus sedikit canggung saat membayangkan lingkungan dan teman baru. Dengan beberapa persiapan santai di rumah, masa peralihan ini dapat dijalani dengan langkah yang lebih nyaman.',
      },
      {
        type: 'h2',
        text: 'Siapkan perlengkapan sejak malam sebelumnya',
      },
      {
        type: 'paragraph',
        text: 'Ajak anak memeriksa seragam, sepatu, alat tulis, dan botol minum satu malam sebelum berangkat. Menaruh semuanya di tempat yang mudah dijangkau mencegah terburu-buru di pagi hari. Ketika pagi dimulai dengan tenang, suasana hati siswa saat melangkah ke gerbang sekolah pun biasanya lebih baik.',
      },
      {
        type: 'h2',
        text: 'Atur waktu berangkat lebih awal',
      },
      {
        type: 'paragraph',
        text: 'Pada minggu pertama, beri kelonggaran waktu di jalan agar anak tidak perlu berlari menuju halaman sekolah. Tiba sedikit lebih awal juga memberi kesempatan untuk mencari lokasi ruang kelas, perpustakaan, atau tempat ibadah tanpa rasa panik. Langkah kecil ini membantu membangun rasa percaya diri sejak hari pertama.',
      },
      {
        type: 'h2',
        text: 'Mulai dari sapaan sederhana',
      },
      {
        type: 'paragraph',
        text: 'Ingatkan anak bahwa hampir semua teman baru di kelas juga merasakan hal yang sama di hari pertama. Tidak perlu langsung akrab dengan semua orang sekaligus, cukup mulai dari tersenyum dan menyapa teman di meja sebelah. Obrolan ringan seputar hobi, kegiatan yang disukai, atau asal sekolah biasanya sudah cukup mencairkan suasana dan membuka pertemanan baru.',
      },
      {
        type: 'h2',
        text: 'Dengarkan cerita pulang sekolah',
      },
      {
        type: 'paragraph',
        text: 'Saat anak kembali ke rumah di sore hari, luangkan waktu untuk mendengarkan ceritanya tanpa terburu-buru memberi nasihat. Tanyakan hal menarik apa yang ia temui atau apakah ada bagian yang membuatnya bingung. Anda juga dapat mengajak anak beristirahat sejenak sebelum merapikan jadwal keesokan hari. Dukungan sederhana dari keluarga menjadi bekal paling hangat selama masa penyesuaian.',
      },
    ],
  },
];
