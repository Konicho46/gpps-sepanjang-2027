import { useState, useEffect, useRef } from "react";
import { X, Menu } from "lucide-react";
import { CHURCH_INFO, NAV_PAGES } from "../data/siteData";

const ALL_PAGES = [{ id: "home", label: "Beranda" }, ...NAV_PAGES];

export default function Navbar({ activePage, onNavigate, overlay = false }) {
  const [menuPhase, setMenuPhase] = useState("closed");
  const menuTimer = useRef(null);
  const menuOpen = menuPhase !== "closed";

  const openMenu = () => {
    window.clearTimeout(menuTimer.current);
    setMenuPhase("expanding");
    menuTimer.current = window.setTimeout(() => {
      setMenuPhase("opening");
      menuTimer.current = window.setTimeout(() => {
        setMenuPhase("open");
      }, 650);
    }, 550);
  };

  const closeMenu = (afterClose) => {
    window.clearTimeout(menuTimer.current);
    setMenuPhase("closing");
    menuTimer.current = window.setTimeout(() => {
      setMenuPhase("closingBackground");
      menuTimer.current = window.setTimeout(() => {
        setMenuPhase("shrinking");
        menuTimer.current = window.setTimeout(() => {
          setMenuPhase("closed");
          afterClose?.();
        }, 450);
      }, 450);
    }, 350);
  };

  // Lock body scroll & handle Escape when full-screen menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => () => window.clearTimeout(menuTimer.current), []);

  const handleSelectPage = (pageId) => {
    closeMenu(() => onNavigate(pageId));
  };

  const overlayTransform = {
    closed: "scaleX(0) scaleY(0.02)",
    expanding: "scaleX(1) scaleY(0.02)",
    opening: "scaleX(1) scaleY(1)",
    open: "scaleX(1) scaleY(1)",
    closing: "scaleX(1) scaleY(1)",
    closingBackground: "translateY(calc(-100% + 3.25rem)) scaleX(1) scaleY(1)",
    shrinking: "translateY(calc(-100% + 3.25rem)) scaleX(0) scaleY(0.02)",
  }[menuPhase];
  const overlayTransformOrigin =
    menuPhase === "closingBackground" || menuPhase === "shrinking"
      ? "calc(100% - 4rem) 100%"
      : "100% 0%";
  const overlayDuration = {
    closed: "0ms",
    expanding: "550ms",
    opening: "650ms",
    open: "650ms",
    closing: "650ms",
    closingBackground: "450ms",
    shrinking: "450ms",
  }[menuPhase];
  const overlayInteraction =
    menuPhase === "open" ? "" : "pointer-events-none";
  const contentMotion =
    menuPhase === "open"
      ? "translate-y-0 opacity-100 delay-75"
      : menuPhase === "closing" ||
          menuPhase === "closingBackground" ||
          menuPhase === "shrinking"
        ? "-translate-y-full opacity-0"
        : "translate-y-4 opacity-0";

  return (
    <>
      <header
        className={`z-40 w-full ${
          overlay
            ? "fixed top-0 inset-x-0 px-5 sm:px-8 pt-5 sm:pt-7"
            : "relative px-5 sm:px-8 pt-5 sm:pt-7"
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Logo ONLY (Left) */}
          <button
            type="button"
            onClick={() => handleSelectPage("home")}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/80 bg-white shadow-xl hover:scale-105 transition-transform cursor-pointer shrink-0"
            aria-label="Kembali ke beranda GPPS Sepanjang"
          >
            <img
              src="/gpps-logo.jpg"
              alt="Logo GPPS Sepanjang"
              className="w-full h-full object-cover"
            />
          </button>

          {/* Expanding MENU Pill Button (Right) */}
          <button
            type="button"
            onClick={openMenu}
            className="inline-flex items-center gap-3 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#e8e2d5] hover:bg-white text-navy-950 font-bold text-sm sm:text-base tracking-[0.12em] uppercase shadow-xl transition-all duration-200 cursor-pointer active:scale-95"
            aria-expanded={menuOpen}
            aria-label="Buka menu navigasi"
          >
            <span>Menu</span>
            <Menu className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
          </button>
        </div>
      </header>

      {/* Full-screen navigation expands horizontally, then vertically. */}
      <div
        className={`menu-overlay fixed inset-0 z-50 overflow-hidden bg-[#dcd3c2] text-navy-950 transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${overlayInteraction} ${menuPhase === "closed" ? "opacity-0" : "opacity-100"}`}
        style={{
          transform: overlayTransform,
          transformOrigin: overlayTransformOrigin,
          transitionDuration: overlayDuration,
        }}
        aria-hidden={!menuOpen}
      >
        <div
          className={`flex-1 grid min-h-0 grid-cols-1 overflow-y-auto transition-[transform,opacity] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid-cols-12 ${contentMotion}`}
        >
          {/* LEFT Column: Giant Page Links */}
          <div className="lg:col-span-7 px-6 sm:px-12 lg:px-16 py-8 sm:py-12 flex flex-col justify-between gap-6 lg:border-r border-navy-950/70">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleSelectPage("home")}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-navy-950/20 bg-white shadow-md cursor-pointer"
                aria-label="Beranda"
              >
                <img
                  src="/gpps-logo.jpg"
                  alt="Logo GPPS Sepanjang"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Mobile Close Button */}
              <button
                type="button"
                onClick={() => closeMenu()}
                className="lg:hidden inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-navy-950 px-4 py-2 rounded-full border border-navy-950/25 cursor-pointer"
              >
                <span>Tutup</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav
              className="flex-1 flex flex-col justify-center space-y-0 sm:space-y-1"
              aria-label="Navigasi layar penuh"
            >
              {ALL_PAGES.map((page, index) => {
                const isActive = activePage === page.id;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelectPage(page.id)}
                    style={{
                      transitionDelay: menuOpen ? `${index * 20}ms` : "0ms",
                    }}
                    className={`menu-link group flex items-center gap-4 text-left text-5xl sm:text-7xl xl:text-[84px] font-extrabold tracking-tight leading-[0.95] transition-[opacity,transform,color] duration-200 ease-out cursor-pointer ${
                      menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                    } ${
                      isActive
                        ? "text-navy-950"
                        : "text-navy-950/70 hover:text-slateBlue-700 hover:translate-x-2"
                    }`}
                  >
                    {isActive && (
                      <span className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-navy-950 shrink-0" />
                    )}
                    <span>{page.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* RIGHT Column: Close Button, Address/Email/Call & Socials */}
          <div className="lg:col-span-5 px-6 sm:px-12 lg:px-16 py-8 sm:py-12 flex flex-col justify-between gap-10">
            <div className="hidden lg:flex justify-end">
              <button
                type="button"
                onClick={() => closeMenu()}
                className="inline-flex items-center gap-2.5 text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-navy-950 hover:text-slateBlue-700 transition-colors cursor-pointer group"
              >
                <span>Tutup</span>
                <X className="w-7 h-7 stroke-[1.8] group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            <div className="space-y-6 text-lg sm:text-xl text-navy-950/90 font-semibold leading-snug">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-950/60 mb-1">
                  Alamat:
                </p>
                <p className="font-extrabold text-navy-950">{CHURCH_INFO.name}</p>
                <a
                  href={CHURCH_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka lokasi ${CHURCH_INFO.name} di Google Maps`}
                  className="hover:underline underline-offset-4"
                >
                  {CHURCH_INFO.address}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-950/60 mb-1">
                  Email:
                </p>
                <a
                  href={`mailto:${CHURCH_INFO.email}`}
                  className="hover:underline underline-offset-4"
                >
                  {CHURCH_INFO.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-950/60 mb-1">
                  Telepon:
                </p>
                <p>{CHURCH_INFO.phone}</p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-1 text-lg sm:text-xl font-bold text-navy-950">
              <a
                href={CHURCH_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="hover:text-slateBlue-700 transition-colors"
              >
                YouTube GPPS Sepanjang
              </a>
              <a
                href={CHURCH_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-slateBlue-700 transition-colors"
              >
                Instagram GPPS Sepanjang
              </a>
              <a
                href={CHURCH_INFO.social.youthInstagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-slateBlue-700 transition-colors"
              >
                Instagram Youth Bunga Bakung
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
