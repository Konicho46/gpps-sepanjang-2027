import { useEffect, useRef, useState } from "react";
import { MISSION_TEXT } from "../data/siteData";

export default function MissionScrollText() {
  const wrapperRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      // 0 when top of wrapper hits top of viewport, 1 when bottom hits bottom
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const words = MISSION_TEXT.split(" ");

  return (
    /* Outer tall track pins the inner viewport until progress reaches 100% */
    <section
      id="mission-scroll"
      ref={wrapperRef}
      className="relative h-[240vh] bg-[#11151d]"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center px-5 sm:px-8 overflow-hidden border-b border-white/5">
        {/* Decorative Floating Side Tiles */}
        <div className="pointer-events-none hidden xl:block">
          <div className="absolute left-6 top-20 w-40 h-28 rounded-2xl bg-gradient-to-br from-slateBlue-700/80 to-navy-900 border border-white/10 -rotate-6 shadow-2xl flex items-end p-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/75">
              GPPS Kids
            </span>
          </div>
          <div className="absolute left-12 bottom-20 w-36 h-32 rounded-2xl bg-gradient-to-br from-gold-500/80 to-[#6e4c17] border border-gold-300/20 rotate-3 shadow-2xl flex items-end p-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/85">
              Worship
            </span>
          </div>
          <div className="absolute right-6 top-16 w-44 h-28 rounded-2xl bg-gradient-to-br from-navy-800 to-slateBlue-800 border border-white/10 rotate-6 shadow-2xl flex items-end p-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/75">
              Youth
            </span>
          </div>
          <div className="absolute right-10 top-1/2 -translate-y-1/2 w-40 h-32 rounded-2xl bg-gradient-to-br from-slateBlue-600/75 to-navy-900 border border-white/10 -rotate-2 shadow-2xl flex items-end p-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/80">
              Community
            </span>
          </div>
          <div className="absolute right-8 bottom-16 w-40 h-28 rounded-2xl bg-gradient-to-br from-crimson-600/80 to-navy-950 border border-white/10 rotate-3 shadow-2xl flex items-end p-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/85">
              Visi 2027
            </span>
          </div>
        </div>

        {/* Scroll-Fill Mission Typography (Gray -> White sweep) */}
        <div className="relative z-10 max-w-4xl mx-auto text-left sm:text-center">
          <p className="text-4xl sm:text-6xl lg:text-[70px] font-bold tracking-tight leading-[1.04]">
            {words.map((word, index) => {
              const wordStart = index / words.length;
              const wordEnd = (index + 1) / words.length;
              const wordProgress = Math.max(
                0,
                Math.min(1, (progress - wordStart) / (wordEnd - wordStart))
              );
              const pct = Math.round(wordProgress * 100);

              return (
                <span
                  key={`${word}-${index}`}
                  className="inline-block mr-[0.22em] bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(90deg, #ffffff ${pct}%, rgba(148, 163, 184, 0.30) ${pct}%)`,
                    WebkitBackgroundClip: "text",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>

          {/* Subtle progress bar indicator */}
          <div className="mt-10 mx-auto max-w-xs h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-slateBlue-400 to-gold-300 transition-[width] duration-75"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            {progress < 0.99 ? "Scroll untuk membaca" : "Lanjutkan ke bawah ↓"}
          </p>
        </div>
      </div>
    </section>
  );
}
