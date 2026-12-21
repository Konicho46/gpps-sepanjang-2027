import { useState, useRef, useEffect } from "react";
import HeroCarousel from "./components/HeroCarousel";
import MissionScrollText from "./components/MissionScrollText";
import WhatsComingUp from "./components/WhatsComingUp";
import PageBanner from "./components/PageBanner";
import PageTransitionLoader from "./components/PageTransitionLoader";
import Footer from "./components/Footer";
import HistoryPage from "./components/pages/HistoryPage";
import ChurchLifePage from "./components/pages/ChurchLifePage";
import GivingPage from "./components/pages/GivingPage";
import ServantPage from "./components/pages/ServantPage";
import EventPage from "./components/pages/EventPage";

const PAGE_META = {
  history: { title: "History", subtitle: "GPPS Sepanjang · Visi 2027" },
  "church-life": { title: "Church Life", subtitle: "Family & Community" },
  giving: { title: "Giving", subtitle: "Persembahan & Dukungan Pelayanan" },
  servant: { title: "Servant", subtitle: "Melayani & Bertumbuh Bersama" },
  event: { title: "Events", subtitle: "Agenda & Kalender Gereja" },
};

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [loaderPhase, setLoaderPhase] = useState("idle"); // idle | entering | exiting
  const [targetPage, setTargetPage] = useState("home");
  const timer1Ref = useRef(null);
  const timer2Ref = useRef(null);

  useEffect(() => {
    return () => {
      if (timer1Ref.current) clearTimeout(timer1Ref.current);
      if (timer2Ref.current) clearTimeout(timer2Ref.current);
    };
  }, []);

  const handleNavigate = (pageId) => {
    if (pageId === activePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (timer1Ref.current) clearTimeout(timer1Ref.current);
    if (timer2Ref.current) clearTimeout(timer2Ref.current);

    setTargetPage(pageId);
    setLoaderPhase("entering");

    // 1. After golden verse shows briefly, swap page underneath & slide loader UP
    timer1Ref.current = setTimeout(() => {
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: "instant" });
      setLoaderPhase("exiting");
    }, 850);

    // 2. Reset loader to idle after slide-up completes
    timer2Ref.current = setTimeout(() => {
      setLoaderPhase("idle");
    }, 1600);
  };

  const currentMeta = PAGE_META[activePage];
  const isChurchLife = activePage === "church-life";

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1524] text-slate-100">
      <PageTransitionLoader phase={loaderPhase} targetPage={targetPage} />

      <main className="flex-1">
        {activePage === "home" ? (
          <>
            <HeroCarousel activePage={activePage} onNavigate={handleNavigate} />
            <MissionScrollText />
            <WhatsComingUp onNavigate={handleNavigate} />
          </>
        ) : (
          <>
            <PageBanner
              title={currentMeta?.title}
              subtitle={currentMeta?.subtitle}
              activePage={activePage}
              onNavigate={handleNavigate}
              lightCanvas={isChurchLife}
            />
            {activePage === "history" && <HistoryPage />}
            {activePage === "church-life" && (
              <ChurchLifePage onNavigate={handleNavigate} />
            )}
            {activePage === "giving" && <GivingPage />}
            {activePage === "servant" && <ServantPage />}
            {activePage === "event" && <EventPage />}
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
