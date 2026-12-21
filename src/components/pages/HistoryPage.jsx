import { useRef } from "react";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import {
  HISTORY_TIMELINE,
  HISTORY_ARCHIVES,
  CURRENT_PASTOR,
} from "../../data/historyData";
import { CHURCH_INFO } from "../../data/siteData";

export default function HistoryPage() {
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const distance = sliderRef.current.clientWidth * 0.72;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-[#0b1524] text-slate-100 py-14 sm:py-20 space-y-20">
      {/* Intro & Current Senior Pastor Card */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
            History
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            A Journey of Faith &amp; Vision 2027
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 leading-snug">
            Discover God&apos;s faithfulness throughout the history of{" "}
            {CHURCH_INFO.fullName}, from the first prayer fellowship to a new
            season of growth in 2027.
          </p>
        </div>

        {/* Current Senior Pastor Spotlight */}
        <div className="rounded-3xl bg-white/[0.04] border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl">
          {/* Portrait Frame (ready for real photo in /public/pastor.jpg) */}
          <div className="md:col-span-5 relative min-h-[320px] sm:min-h-[380px] overflow-hidden">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${CURRENT_PASTOR.bg} flex items-center justify-center`}
            >
              <div className="w-28 h-28 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/60">
                <User className="w-14 h-14" />
              </div>
            </div>
            {/* Bottom-only subtle gradient */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                {CURRENT_PASTOR.period}
              </p>
              <p className="text-2xl font-extrabold text-white leading-tight">
                {CURRENT_PASTOR.name}
              </p>
            </div>
          </div>

          {/* Pastoral Message */}
          <div className="md:col-span-7 p-7 sm:p-11 flex flex-col justify-center space-y-5">
            <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slateBlue-500/20 text-slateBlue-200 border border-slateBlue-400/30">
              {CURRENT_PASTOR.role}
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {CURRENT_PASTOR.name}
            </h3>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">
              {CURRENT_PASTOR.message}
            </p>
            <div className="pt-4 border-t border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/25 bg-white shrink-0">
                <img
                  src="/gpps-logo.jpg"
                  alt="Logo GPPS Sepanjang"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-white">“Firman-Mu itu pelita bagi kakiku.”</p>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-300">
                  Psalm 119:105
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Archive Image Slider (Hover-Only Slide-Up Text, NOT clickable) */}
      <section className="space-y-6">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
              Church Archives
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Ministry Through the Years
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlider("left")}
              aria-label="Scroll church archives left"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition cursor-pointer active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("right")}
              aria-label="Scroll church archives right"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition cursor-pointer active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="max-w-[1440px] mx-auto px-5 sm:px-8 flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
        >
          {HISTORY_ARCHIVES.map((item) => (
            /* Pure div — NOT clickable; text slides up from bottom on hover only */
            <div
              key={item.id}
              className="group relative shrink-0 w-[290px] sm:w-[360px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 snap-start select-none cursor-default shadow-xl"
            >
              {/* Photo Background (replace div gradient with <img> when ready) */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.bg} transition-transform duration-700 ease-out group-hover:scale-105`}
              />
              <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-40" />

              {/* Subtle bottom-only gradient (no full black overlay!) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Text Slides Up Inside Photo on Hover */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-1.5">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                  {item.era}
                </span>
                <h3 className="text-2xl font-extrabold text-white leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-slate-100/90 leading-snug">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {HISTORY_TIMELINE.map((item, idx) => (
            <div
              key={item.year}
              className="rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 p-6 sm:p-7 transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slateBlue-500/20 text-slateBlue-200 border border-slateBlue-400/30">
                  {item.year}
                </span>
                <span className="text-sm font-bold text-white/30">0{idx + 1}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white">{item.title}</h3>
              <p className="text-base text-slate-300 leading-snug">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
