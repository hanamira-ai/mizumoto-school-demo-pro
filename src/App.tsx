import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DemoRibbon } from './components/DemoRibbon';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { RouteFocusManager } from './components/RouteFocusManager';
import { ACTIVE_PACKAGE } from './config/site';

const BerandaPage = lazy(() =>
  import('./pages/BerandaPage').then((m) => ({ default: m.BerandaPage })),
);
const ProfilPage = lazy(() =>
  import('./pages/ProfilPage').then((m) => ({ default: m.ProfilPage })),
);
const ProgramPage = lazy(() =>
  import('./pages/ProgramPage').then((m) => ({ default: m.ProgramPage })),
);
const EkstrakurikulerPage = lazy(() =>
  import('./pages/EkstrakurikulerPage').then((m) => ({
    default: m.EkstrakurikulerPage,
  })),
);
const FasilitasPage = lazy(() =>
  import('./pages/FasilitasPage').then((m) => ({ default: m.FasilitasPage })),
);
const GaleriPage = lazy(() =>
  import('./pages/GaleriPage').then((m) => ({ default: m.GaleriPage })),
);
const GuruPage = lazy(() =>
  import('./pages/GuruPage').then((m) => ({ default: m.GuruPage })),
);
const PrestasiPage = lazy(() =>
  import('./pages/PrestasiPage').then((m) => ({ default: m.PrestasiPage })),
);
const PendaftaranPage = lazy(() =>
  import('./pages/PendaftaranPage').then((m) => ({ default: m.PendaftaranPage })),
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })),
);
const KontakPage = lazy(() =>
  import('./pages/KontakPage').then((m) => ({ default: m.KontakPage })),
);
const BeritaPage = lazy(() =>
  import('./pages/BeritaPage').then((m) => ({ default: m.BeritaPage })),
);
const BeritaDetailPage = lazy(() =>
  import('./pages/BeritaDetailPage').then((m) => ({
    default: m.BeritaDetailPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function PageFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto min-h-[40vh] max-w-[1120px] px-4 py-16 text-sm text-text-muted sm:px-6 md:py-24"
    >
      Memuat halaman...
    </div>
  );
}

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = ACTIVE_PACKAGE;
  }, []);

  return (
    <BrowserRouter>
      <RouteFocusManager />
      <div className="flex min-h-screen flex-col bg-background text-text">
        <DemoRibbon />
        <Navbar />

        <main className="flex-1">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<BerandaPage />} />
              <Route path="/profil" element={<ProfilPage />} />
              <Route path="/program" element={<ProgramPage />} />
              <Route path="/ekstrakurikuler" element={<EkstrakurikulerPage />} />
              <Route path="/fasilitas" element={<FasilitasPage />} />
              <Route path="/galeri" element={<GaleriPage />} />
              <Route path="/guru" element={<GuruPage />} />
              <Route path="/prestasi" element={<PrestasiPage />} />
              <Route path="/pendaftaran" element={<PendaftaranPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/kontak" element={<KontakPage />} />
              <Route path="/berita" element={<BeritaPage />} />
              <Route path="/berita/:slug" element={<BeritaDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}
