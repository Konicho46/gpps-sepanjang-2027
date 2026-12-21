import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EVENTS } from "../data/eventData";
import Navbar from "./Navbar";

export default function HeroCarousel({ activePage, onNavigate }) {
  // Max 5 latest events for the homepage slider
  const latestEvents = EVENTS.slice(0, 5);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? latestEvents.length - 1 : prev - 1));
  }, [latestEvents.length]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === latestEvents.length - 1 ? 0 : prev + 1));
  }, [latestEvents.length]);

  // Smooth auto-advance every 7 seconds
  useEffect(() => {
    const timer = setInterval(goNext, 7000);
    return () => clearInterval(timer);
  }, [goNext, currentIndex]);

  return (
    <section className="bg-[#0b1524]">
      {/* Rounded Video Hero Container — NO bottom white ticker strip */}
      <div className="relative w-full min-h-[88vh] sm:min-h-[94vh] flex flex-col justify-end overflow-hidden rounded-b-[28px] sm:rounded-b-[40px] bg-gradient-to-br from-navy-950 via-[#172f4e] to-slateBlue-800 shadow-2xl">
        {/* Background WebM Video — drop your file into /public/hero-video.webm */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/hero-video.webm" type="video/webm" />
        </video>

        {/* Subtle sunbeam & dark scrim overlay so slider & nav remain crisp over any video */}
        <div className="pointer-events-none absolute inset-0 z-[1] hero-sunbeams opacity-75" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#091525]/85 via-[#091525]/35 to-[#091525]/45" />

        {/* Logo-only (left) + Expanding MENU Pill Button (right) */}
        <Navbar activePage={activePage} onNavigate={onNavigate} overlay />

        {/* Floating Warm Sand/Cream Event Slider Card */}
        <div className="relative z-20 max-w-5xl w-full mx-auto px-7 sm:px-10 pb-10 sm:pb-14 pt-32">
          <div className="relative">
            {/* Left Overlapping White Arrow Button */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Event sebelumnya"
              className="absolute -left-5 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-gold-50 text-navy-950 border border-navy-950/20 shadow-xl flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-90"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Right Overlapping White Arrow Button */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Event berikutnya"
              className="absolute -right-5 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-gold-50 text-navy-950 border border-navy-950/20 shadow-xl flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-90"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Slider Viewport */}
            <div className="rounded-[24px] sm:rounded-[32px] bg-[#e6dfd2]/95 backdrop-blur-md text-navy-950 shadow-2xl border border-white/50 overflow-hidden">
              {/* Top Bar: WHAT'S ON + Pagination Dots (max 5) */}
              <div className="flex items-center justify-between px-7 sm:px-10 pt-6 sm:pt-7 pb-1">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-navy-900/75">
                  What&apos;s On
                </span>
                <div className="flex items-center gap-2">
                  {latestEvents.map((ev, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Lihat event ${idx + 1}: ${ev.title}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "w-6 bg-navy-950"
                            : "w-2 bg-navy-950/30 hover:bg-navy-950/60"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Smooth Sliding Track */}
              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {latestEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="w-full shrink-0 px-7 sm:px-10 pt-2 pb-7 sm:pb-9 flex flex-col md:flex-row md:items-end justify-between gap-6"
                  >
                    <div className="space-y-2 max-w-xl">
                      <p className="text-sm font-bold uppercase tracking-wider text-slateBlue-700">
                        {ev.day} {ev.month} {ev.year} · {ev.time}
                      </p>
                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-navy-950 leading-[0.98]">
                        {ev.title}
                      </h2>
                      <p className="text-base sm:text-lg font-medium text-navy-900/80 leading-snug">
                        {ev.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate("event")}
                      className="shrink-0 px-7 py-3.5 rounded-full bg-navy-950 hover:bg-slateBlue-700 text-white text-sm font-bold uppercase tracking-[0.14em] transition-all cursor-pointer active:scale-95 shadow-lg"
                    >
                      Register Here
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
