import { useEffect, useRef, useState } from "react";
import { useCmsData } from "../context/CmsContext";

export default function MissionScrollText() {
  const wrapperRef = useRef(null);
  const lastProgressRef = useRef(-1);
  const [progress, setProgress] = useState(0);
  const { missionText } = useCmsData("home");

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      // 0 when top of wrapper hits top of viewport, 1 when bottom hits bottom
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      const roundedProgress = Math.round(clamped * 100) / 100;
      if (roundedProgress !== lastProgressRef.current) {
        lastProgressRef.current = roundedProgress;
        setProgress(roundedProgress);
      }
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

  const words = missionText.split(" ");
  return (
    /* Outer tall track pins the inner viewport until progress reaches 100% */
    <section
      id="mission-scroll"
      ref={wrapperRef}
      className="relative h-[240vh] bg-[#f7f6f2]"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center px-5 sm:px-8 overflow-hidden border-b border-navy-950/10">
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
                    backgroundImage: `linear-gradient(90deg, #17212b ${pct}%, rgba(71, 85, 105, 0.28) ${pct}%)`,
                    WebkitBackgroundClip: "text",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </p>

          {/* Subtle progress bar indicator */}
          <div className="mt-10 mx-auto max-w-xs h-1 rounded-full bg-navy-950/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-slateBlue-400 to-gold-300"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
