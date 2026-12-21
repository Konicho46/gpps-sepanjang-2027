import { useEffect, useRef, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroCarousel from './components/HeroCarousel';
import MissionScrollText from './components/MissionScrollText';
import WhatsComingUp from './components/WhatsComingUp';
import HomeServices from './components/HomeServices';
import HistoryPage from './components/pages/HistoryPage';
import ChurchLifePage from './components/pages/ChurchLifePage';
import GivingPage from './components/pages/GivingPage';
import ServantPage from './components/pages/ServantPage';
import EventPage from './components/pages/EventPage';
import GalleryPage from './components/pages/GalleryPage';
import GalleryAlbumPage from './components/pages/GalleryAlbumPage';
import PageTransitionLoader from './components/PageTransitionLoader';
import PageBanner from './components/PageBanner';
import { CHURCH_INFO, PAGE_BANNERS } from './data/siteData';

// Supaya tiap pindah halaman otomatis scroll ke paling atas
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Halaman Beranda
function HomePage({ onNavigate }) {
  return (
    <>
      <HeroCarousel onNavigate={onNavigate} />
      <MissionScrollText />
      <HomeServices />
      <WhatsComingUp onNavigate={onNavigate} />
    </>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [transitionPhase, setTransitionPhase] = useState('idle');
  const [targetPage, setTargetPage] = useState('home');
  const transitionTimer = useRef(null);
  const activePage = pathname === '/'
    ? 'home'
    : pathname.split('/').filter(Boolean)[0];
  const pageBanner = activePage === 'home' ? null : PAGE_BANNERS[activePage];

  useEffect(() => {
    return () => window.clearTimeout(transitionTimer.current);
  }, []);

  const handleNavigate = (pageId) => {
    const targetPath = pageId === 'home' ? '/' : `/${pageId}`;
    if (pathname === targetPath) return;

    window.clearTimeout(transitionTimer.current);
    setTargetPage(pageId);
    setTransitionPhase('entering');
    transitionTimer.current = window.setTimeout(() => {
      navigate(targetPath);
      setTransitionPhase('exiting');
      transitionTimer.current = window.setTimeout(() => {
        setTransitionPhase('idle');
      }, 700);
    }, 850);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f6f2] text-[#17212b]">
      <PageTransitionLoader phase={transitionPhase} targetPage={targetPage} />
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        overlay
      />

      <main key={pathname} className="page-enter flex-grow">
        {pageBanner && (
          <PageBanner
            title={pageBanner.title}
            subtitle={CHURCH_INFO.visionBadge}
            mediaType={pageBanner.mediaType}
            mediaSrc={pageBanner.mediaSrc}
          />
        )}
        <Routes>
          <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/church-life" element={<ChurchLifePage />} />
          <Route path="/giving" element={<GivingPage />} />
          <Route path="/servant" element={<ServantPage />} />
          <Route path="/event" element={<EventPage />} />
          <Route path="/gallery/:albumId" element={<GalleryAlbumPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route
            path="*"
            element={<HomePage onNavigate={handleNavigate} />}
          />
        </Routes>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}