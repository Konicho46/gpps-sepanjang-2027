import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_PAGES } from "../data/siteData";

const ALL_PAGES = [{ id: "home", label: "Beranda" }, ...NAV_PAGES];
const MENU_CLOSE_DURATION_MS = 550;

export default function Navbar({ activePage, onNavigate }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef(null);
  const openFrame = useRef(null);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    window.cancelAnimationFrame(openFrame.current);
    setMenuVisible(true);
    openFrame.current = window.requestAnimationFrame(() => {
      setMenuOpen(true);
    });
  };

  const closeMenu = (afterClose) => {
    window.clearTimeout(closeTimer.current);
    window.cancelAnimationFrame(openFrame.current);
    setMenuOpen(false);
    closeTimer.current = window.setTimeout(() => {
      setMenuVisible(false);
      afterClose?.();
    }, MENU_CLOSE_DURATION_MS);
  };

  useEffect(() => {
    if (!menuVisible) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuVisible]);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.cancelAnimationFrame(openFrame.current);
    },
    []
  );

  const handleSelectPage = (pageId) => {
    closeMenu(() => onNavigate(pageId));
  };

  const handleLogoClick = () => {
    if (menuVisible) {
      closeMenu(() => onNavigate("home"));
      return;
    }
    onNavigate("home");
  };

  const handleMenuToggle = () => {
    if (menuOpen) {
      closeMenu();
      return;
    }
    openMenu();
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[60] w-full px-5 pt-5 sm:px-8 sm:pt-7"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleLogoClick}
            className="h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-white/80 bg-white shadow-xl transition-transform hover:scale-105 sm:h-16 sm:w-16"
            aria-label="Kembali ke beranda GPPS Sepanjang"
          >
            <img
              src="/gpps-logo.jpg"
              alt="Logo GPPS Sepanjang"
              className="h-full w-full object-cover"
            />
          </button>

          <button
            type="button"
            onClick={handleMenuToggle}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-[#e8e2d5]/95 text-navy-950 shadow-xl backdrop-blur transition-colors hover:bg-white sm:h-14 sm:w-14"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          >
            {menuOpen ? (
              <X className="h-5 w-5 transition-transform duration-300 sm:h-6 sm:w-6" />
            ) : (
              <Menu className="h-5 w-5 transition-transform duration-300 sm:h-6 sm:w-6" />
            )}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 ${
          menuVisible ? "visible" : "invisible"
        }`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Tutup menu navigasi"
          onClick={() => closeMenu()}
          className={`absolute inset-0 h-full w-full bg-navy-950/35 backdrop-blur-sm transition-[opacity,backdrop-filter] duration-500 ${
            menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        <aside
          aria-label="Menu navigasi"
          aria-hidden={!menuOpen}
          className={`absolute inset-y-0 right-0 w-[90vw] max-w-[760px] bg-[#091525] text-white shadow-2xl transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[58vw] ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav
            aria-label="Halaman"
            className="mx-auto flex h-full max-w-[640px] flex-col justify-center gap-3 px-7 pt-20 sm:gap-4 sm:px-12 sm:pt-24 lg:px-16"
          >
            {ALL_PAGES.map((page, index) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => handleSelectPage(page.id)}
                  style={{
                    transitionDelay: menuOpen ? `${index * 35}ms` : "0ms",
                  }}
                  className={`group flex items-center gap-4 text-left transition-[opacity,transform,color] duration-300 ${
                    menuOpen
                      ? "translate-x-0 opacity-100"
                      : "translate-x-8 opacity-0"
                  } ${
                    isActive
                      ? "text-gold-300"
                      : "text-white/85 hover:text-gold-300"
                  }`}
                >
                  <span className="w-8 shrink-0 text-xs font-semibold tracking-wider text-white/40 sm:w-10 sm:text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 text-[clamp(1.75rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight">
                    {page.label}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/35 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-300 sm:h-6 sm:w-6" />
                </button>
              );
            })}
          </nav>
        </aside>
      </div>
    </>
  );
}
