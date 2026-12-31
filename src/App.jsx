import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter as Router,
  Navigate,
  Routes,
  Route,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroCarousel from './components/home/HeroCarousel';
import ConnectRequestSection from './components/home/ConnectRequestSection';
import MissionScrollText from './components/home/MissionScrollText';
import WhatsComingUp from './components/home/WhatsComingUp';
import HomeServices from './components/home/HomeServices';
import HistoryPage from './components/pages/HistoryPage';
import ChurchLifePage from './components/pages/ChurchLifePage';
import GivingPage from './components/pages/GivingPage';
import ServantPage from './components/pages/ServantPage';
import EventPage from './components/pages/EventPage';
import GalleryPage from './components/pages/GalleryPage';
import GalleryAlbumPage from './components/pages/GalleryAlbumPage';
import PageTransitionLoader from './components/common/PageTransitionLoader';
import PageBanner from './components/common/PageBanner';
import { CHURCH_INFO, PAGE_BANNERS } from './data/siteData';
import { CmsProvider, useCms } from './context/CmsContext';

const AdminPage = lazy(() => import('./components/pages/AdminPage'));
const LOADER_EXIT_DURATION_MS = 350;
const ENABLE_PAGE_TRANSITION_LOADER = true;

// Redirects old English slugs (and /beranda) to the Indonesian routes,
// preserving any route params such as team/album ids.
function LegacyRedirect({ to }) {
  const params = useParams();
  const target = Object.entries(params).reduce(
    (acc, [key, value]) => acc.replace(`:${key}`, value),
    to
  );
  return <Navigate to={target} replace />;
}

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
      <HomeServices />
      <MissionScrollText />
      <WhatsComingUp onNavigate={onNavigate} />
      <ConnectRequestSection />
    </>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { loadError } = useCms();
  const [transitionPhase, setTransitionPhase] = useState(
    ENABLE_PAGE_TRANSITION_LOADER ? 'entering' : 'idle'
  );
  const [targetPage, setTargetPage] = useState('home');
  const [transitionId, setTransitionId] = useState(0);
  const [routeReady, setRouteReady] = useState(false);
  const [barAnimationComplete, setBarAnimationComplete] = useState(false);
  const [progressComplete, setProgressComplete] = useState(false);
  const transitionTimer = useRef(null);
  const pendingPath = useRef(null);
  const activePage = pathname === '/'
    ? 'home'
    : pathname.split('/').filter(Boolean)[0];
  const pageBanner = activePage === 'home' ? null : PAGE_BANNERS[activePage];

  useEffect(() => {
    return () => window.clearTimeout(transitionTimer.current);
  }, []);

  useEffect(() => {
    if (!ENABLE_PAGE_TRANSITION_LOADER) return undefined;
    setTargetPage(activePage);
    setTransitionId((current) => current + 1);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transitionTimer.current = window.setTimeout(() => {
        setRouteReady(true);
        setBarAnimationComplete(true);
      }, 300);
      return () => window.clearTimeout(transitionTimer.current);
    }

    let active = true;
    const waitForInitialResources = async () => {
      if (document.readyState !== 'complete') {
        await new Promise((resolve) => {
          window.addEventListener('load', resolve, { once: true });
        });
      }
      await document.fonts?.ready;
      await new Promise((resolve) => {
        window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
      });
      if (!active) return;
      if (active) setRouteReady(true);
    };
    waitForInitialResources();

    // Guaranteed fallback: never keep the loader blocked on a lazy image,
    // blocked request, or browser that does not fire the animation event.
    const fallbackTimer = window.setTimeout(() => {
      if (!active) return;
      setRouteReady(true);
      setBarAnimationComplete(true);
    }, 2200);

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (!pendingPath.current || pathname !== pendingPath.current) return undefined;

    pendingPath.current = null;
    let active = true;
    const markRouteReady = async () => {
      await new Promise((resolve) => {
        window.requestAnimationFrame(() => window.requestAnimationFrame(resolve));
      });
      await document.fonts?.ready;
      if (!active) return;

      const visibleImages = [...document.querySelectorAll('main img')].filter((image) => {
        const bounds = image.getBoundingClientRect();
        return (
          image.currentSrc &&
          bounds.width > 0 &&
          bounds.height > 0 &&
          bounds.bottom > 0 &&
          bounds.top < window.innerHeight
        );
      });
      await Promise.all(
        visibleImages.map((image) => image.decode().catch(() => undefined))
      );

      if (active) setRouteReady(true);
    };
    markRouteReady();

    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (
      !routeReady ||
      !barAnimationComplete ||
      progressComplete ||
      transitionPhase !== 'entering'
    ) {
      return;
    }

    setProgressComplete(true);
    transitionTimer.current = window.setTimeout(() => {
      setTransitionPhase('exiting');
      transitionTimer.current = window.setTimeout(() => {
        setTransitionPhase('idle');
      }, LOADER_EXIT_DURATION_MS);
    }, 200);
  }, [barAnimationComplete, progressComplete, routeReady, transitionPhase]);

  const handleNavigate = (pageId) => {
    const targetPath = pageId === 'home' ? '/' : `/${pageId}`;
    if (pathname === targetPath) return;
    if (
      !ENABLE_PAGE_TRANSITION_LOADER ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      navigate(targetPath);
      return;
    }

    window.clearTimeout(transitionTimer.current);
    pendingPath.current = targetPath;
    setRouteReady(false);
    setBarAnimationComplete(false);
    setProgressComplete(false);
    setTargetPage(pageId);
    setTransitionId((current) => current + 1);
    setTransitionPhase('entering');
    transitionTimer.current = window.setTimeout(() => {
      navigate(targetPath);
    }, 320);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f6f2] text-[#17212b]">
      {ENABLE_PAGE_TRANSITION_LOADER && (
        <PageTransitionLoader
          phase={transitionPhase}
          targetPage={targetPage}
          transitionId={transitionId}
          onProgressAnimationComplete={() => setBarAnimationComplete(true)}
        />
      )}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main key={pathname} className="page-enter flex-grow">
        {loadError && (
          <p
            role="alert"
            className="bg-crimson-50 px-5 py-3 text-center text-sm font-medium text-crimson-800"
          >
            CMS: {loadError}
          </p>
        )}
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
          <Route path="/sejarah" element={<HistoryPage />} />
          <Route path="/kehidupan-gereja" element={<ChurchLifePage />} />
          <Route path="/persembahan" element={<GivingPage />} />
          <Route path="/pelayanan" element={<ServantPage />} />
          <Route path="/pelayanan/:teamId" element={<ServantPage />} />
          <Route path="/acara" element={<EventPage />} />
          <Route path="/galeri/:albumId" element={<GalleryAlbumPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          {/* Redirect slug Inggris lama ke route Bahasa Indonesia */}
          <Route path="/beranda" element={<LegacyRedirect to="/" />} />
          <Route path="/history" element={<LegacyRedirect to="/sejarah" />} />
          <Route path="/church-life" element={<LegacyRedirect to="/kehidupan-gereja" />} />
          <Route path="/giving" element={<LegacyRedirect to="/persembahan" />} />
          <Route path="/servant" element={<LegacyRedirect to="/pelayanan" />} />
          <Route path="/servant/:teamId" element={<LegacyRedirect to="/pelayanan/:teamId" />} />
          <Route path="/event" element={<LegacyRedirect to="/acara" />} />
          <Route path="/gallery" element={<LegacyRedirect to="/galeri" />} />
          <Route path="/gallery/:albumId" element={<LegacyRedirect to="/galeri/:albumId" />} />
          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="min-h-[70vh] bg-[#f7f6f2] px-5 py-16 text-center text-slate-600">
                    Memuat CMS...
                  </div>
                }
              >
                <AdminPage />
              </Suspense>
            }
          />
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
      <CmsProvider>
        <ScrollToTop />
        <AppContent />
      </CmsProvider>
    </Router>
  );
}