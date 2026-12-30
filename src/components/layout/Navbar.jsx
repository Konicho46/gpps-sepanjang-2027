import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { NAV_PAGES } from "../../data/siteData";

const ALL_PAGES = [{ id: "home", label: "Beranda" }, ...NAV_PAGES];
const EXIT_SPEED = 1.5;

export default function Navbar({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const tlRef = useRef(null);
  const enterEndTimeRef = useRef(0);
  const isOpenRef = useRef(false);
  const pendingNavRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const nav = navRef.current;
      if (!nav) return;

      const bg = nav.querySelector("[data-nav-bg]");
      const panels = nav.querySelectorAll("[data-nav-panel]");
      const items = nav.querySelectorAll("[data-nav-item]");
      const barTop = document.querySelector("[data-bar-top]");
      const barMid = document.querySelector("[data-bar-mid]");
      const barBot = document.querySelector("[data-bar-bot]");

      gsap.set(nav, { visibility: "hidden", pointerEvents: "none" });
      gsap.set(bg, { opacity: 0 });

      const tl = gsap.timeline({
        paused: true,
        onComplete() {
          if (pendingNavRef.current) {
            const target = pendingNavRef.current;
            pendingNavRef.current = null;
            onNavigate(target);
          }
        },
        onReverseComplete() {
          gsap.set(nav, { visibility: "hidden", pointerEvents: "none" });
          if (pendingNavRef.current) {
            const target = pendingNavRef.current;
            pendingNavRef.current = null;
            onNavigate(target);
          }
        },
      });

      if (reduceMotion) {
        tl.set(nav, { visibility: "visible", pointerEvents: "auto" })
          .set(bg, { opacity: 1 })
          .set(panels, { x: "0%", y: 0, rotation: 0 })
          .set(items, { opacity: 1, x: 0 })
          .addPause();

        enterEndTimeRef.current = tl.duration();

        tl.set(bg, { opacity: 0 }).set(nav, {
          visibility: "hidden",
          pointerEvents: "none",
        });
      } else {
        // ═══ ENTER (adapted from GSAP Interruptible Enter/Exit Menu) ═══
        tl.set(nav, { visibility: "visible", pointerEvents: "auto" })
          .to(
            bg,
            {
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
              easeReverse: "power4.out",
            },
            0
          )
          .fromTo(
            panels,
            { x: "110%", y: 0, rotation: 0 },
            {
              x: "0%",
              y: 0,
              duration: 0.6,
              ease: "back.out(1.2)",
              easeReverse: "power3.in",
              stagger: 0.1,
            },
            0
          )
          .fromTo(
            items,
            { opacity: 0, x: -20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.85,
              ease: "expo.out",
              easeReverse: "power3.in",
              stagger: 0.035,
            },
            0.12
          );

        if (barTop && barMid && barBot) {
          tl.fromTo(
            barTop,
            { attr: { x1: 3, y1: 6.5, x2: 17, y2: 6.5 } },
            {
              attr: { x1: 5, y1: 5, x2: 15, y2: 15 },
              duration: 0.35,
              ease: "back.out(1.4)",
              easeReverse: "power3.out",
            },
            0.05
          )
            .fromTo(
              barMid,
              { opacity: 1 },
              {
                opacity: 0,
                duration: 0.18,
                ease: "power2.out",
              },
              0.05
            )
            .fromTo(
              barBot,
              { attr: { x1: 3, y1: 13.5, x2: 17, y2: 13.5 } },
              {
                attr: { x1: 15, y1: 5, x2: 5, y2: 15 },
                duration: 0.35,
                ease: "back.out(1.4)",
                easeReverse: "power3.out",
              },
              0.05
            );
        }

        // ═══ PAUSE between Enter and Exit ═══
        tl.addPause();
        enterEndTimeRef.current = tl.duration();

        // ═══ EXIT — panels fall down with random rotation, bottom first ═══
        if (barTop && barMid && barBot) {
          tl.to(barTop, {
            attr: { x1: 3, y1: 6.5, x2: 17, y2: 6.5 },
            duration: 0.2,
            ease: "power3.in",
          })
            .to(
              barMid,
              {
                opacity: 1,
                duration: 0.2,
                ease: "power2.out",
              },
              "<"
            )
            .to(
              barBot,
              {
                attr: { x1: 3, y1: 13.5, x2: 17, y2: 13.5 },
                duration: 0.2,
                ease: "power3.in",
              },
              "<"
            );
        }

        tl.to(
          panels,
          {
            y: "110vh",
            rotation: "random(-22, 22)",
            duration: 0.9,
            ease: "power3.in",
            stagger: {
              from: "end",
              each: 0.03,
            },
          },
          "<"
        )
          .to(
            bg,
            {
              opacity: 0,
              duration: 0.3,
              ease: "power2.in",
            },
            "<0.12"
          )
          .set(nav, { visibility: "hidden", pointerEvents: "none" });
      }

      tlRef.current = tl;
    });

    return () => {
      ctx.revert();
      tlRef.current = null;
    };
  }, [onNavigate]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const openMenu = () => {
    const tl = tlRef.current;
    isOpenRef.current = true;
    setMenuOpen(true);
    if (!tl) return;
    if (tl.time() >= enterEndTimeRef.current) {
      tl.timeScale(1).restart();
    } else {
      tl.timeScale(1).play();
    }
  };

  const closeMenu = (afterTarget = null) => {
    const tl = tlRef.current;
    pendingNavRef.current = afterTarget;
    isOpenRef.current = false;
    setMenuOpen(false);
    if (!tl) {
      if (afterTarget) onNavigate(afterTarget);
      return;
    }
    if (tl.time() < enterEndTimeRef.current) {
      // Interrupted mid-enter -> reverse quickly with easeReverse
      tl.timeScale(EXIT_SPEED).reverse();
    } else {
      // Fully open -> play forward into falling exit animation
      tl.timeScale(1).play();
    }
  };

  const handleSelectPage = (pageId) => {
    closeMenu(pageId);
  };

  const handleLogoClick = () => {
    if (isOpenRef.current) {
      closeMenu("home");
      return;
    }
    onNavigate("home");
  };

  const handleMenuToggle = () => {
    if (isOpenRef.current) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] w-full px-5 pt-5 sm:px-8 sm:pt-7">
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
            ref={toggleBtnRef}
            type="button"
            onClick={handleMenuToggle}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-[#e8e2d5]/95 text-navy-950 shadow-xl backdrop-blur transition-colors hover:bg-white sm:h-14 sm:w-14"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <line
                data-bar-top
                x1="3"
                y1="6.5"
                x2="17"
                y2="6.5"
                stroke="#0f2138"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <line
                data-bar-mid
                x1="3"
                y1="10"
                x2="17"
                y2="10"
                stroke="#0f2138"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <line
                data-bar-bot
                x1="3"
                y1="13.5"
                x2="17"
                y2="13.5"
                stroke="#0f2138"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <div
        ref={navRef}
        className="invisible fixed inset-0 z-[60] flex flex-col items-end gap-2 p-3 sm:p-4"
        aria-hidden={!menuOpen}
      >
        <button
          data-nav-bg
          type="button"
          tabIndex={-1}
          aria-label="Tutup menu navigasi"
          onClick={() => closeMenu()}
          className="absolute inset-0 h-full w-full bg-[#091525]/55 backdrop-blur-sm"
        />

        {/* Single clean navigation panel */}
        <nav
          data-nav-panel
          aria-label="Halaman"
          className="relative z-[3] flex w-full max-w-[480px] flex-1 flex-col justify-center overflow-y-auto rounded-2xl border border-navy-950/15 bg-[#f7f6f2] px-7 pb-8 pt-20 text-navy-950 shadow-2xl sm:px-10 sm:pt-24"
        >
          <ul className="flex flex-col gap-1 sm:gap-1.5">
            {ALL_PAGES.map((page, index) => {
              const isActive = activePage === page.id;
              return (
                <li key={page.id} data-nav-item className="overflow-hidden">
                  <button
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleSelectPage(page.id)}
                    className={`group flex w-full items-center gap-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? "text-gold-700"
                        : "text-navy-950 hover:text-gold-700"
                    }`}
                  >
                    <span className="w-6 shrink-0 text-xs font-semibold tracking-wider text-navy-950/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 text-[clamp(1.35rem,3.2vw,1.9rem)] font-bold leading-tight tracking-tight">
                      {page.label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-navy-950/30 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700" />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
