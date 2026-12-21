import { useEffect, useState } from "react";
import Navbar from "./Navbar";

export default function PageBanner({
  title,
  activePage,
  onNavigate,
  subtitle,
  lightCanvas = false,
}) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Giant title slides smoothly DOWN behind the clipped bottom edge of the banner on scroll
  const translateY = Math.min(180, scrollY * 0.55);
  const titleOpacity = Math.max(0.15, 1 - scrollY / 420);

  return (
    <section
      className={`relative px-0 pb-2 ${lightCanvas ? "bg-[#eae3d6]" : "bg-[#0b1524]"}`}
    >
      <div className="relative w-full rounded-b-[28px] sm:rounded-b-[40px] overflow-hidden min-h-[42vh] sm:min-h-[52vh] flex flex-col justify-end bg-gradient-to-br from-navy-950 via-[#17304f] to-slateBlue-800 shadow-2xl">
        {/* Background ambient glow & sunbeam motif */}
        <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091525]/90 via-[#091525]/35 to-[#091525]/45" />

        {/* Logo-only + MENU Pill Navbar */}
        <Navbar activePage={activePage} onNavigate={onNavigate} overlay />

        {/* Huge Centered Display Title that hides downward on scroll */}
        <div
          className="relative z-20 text-center px-5 pb-3 sm:pb-5 pt-28 will-change-transform"
          style={{
            transform: `translateY(${translateY}px)`,
            opacity: titleOpacity,
          }}
        >
          {subtitle && (
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-gold-300 mb-1">
              {subtitle}
            </p>
          )}
          <h1 className="text-6xl sm:text-8xl lg:text-[128px] font-black uppercase tracking-tight leading-[0.82] text-white drop-shadow-xl">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
