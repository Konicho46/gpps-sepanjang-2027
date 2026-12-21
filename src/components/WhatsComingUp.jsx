import { ChevronRight } from "lucide-react";
import { UPCOMING_CARDS } from "../data/eventData";

export default function WhatsComingUp({ onNavigate }) {
  return (
    <section className="relative bg-[#0b1524] pt-12 sm:pt-16 pb-20 sm:pb-28 overflow-hidden">
      {/* Subtle ambient glow behind fanned cards */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[780px] h-[260px] rounded-full bg-slateBlue-600/15 blur-3xl" />

      {/* Fanned / Overlapping Cards Row (Screenshot 3) */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-start lg:justify-center overflow-x-auto no-scrollbar pb-10 pt-6 px-2 sm:px-4 -mx-2 sm:mx-0">
          {UPCOMING_CARDS.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate("event")}
              className={`group relative shrink-0 w-[195px] h-[195px] sm:w-[215px] sm:h-[215px] rounded-2xl bg-gradient-to-br ${card.bg} border ${card.border} ${card.rotate} ${card.offsetY} ${
                index !== 0 ? "-ml-8 sm:-ml-10" : ""
              } p-5 flex flex-col justify-between text-left shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out hover:rotate-0 hover:translate-y-0 hover:scale-105 hover:z-30 cursor-pointer overflow-hidden`}
              style={{ zIndex: index + 1 }}
            >
              {/* Soft glossy top sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/25" />

              <span
                className={`relative z-10 text-[10px] font-bold uppercase tracking-[0.18em] ${
                  card.textColor === "text-navy-950"
                    ? "text-navy-800/70"
                    : "text-white/75"
                }`}
              >
                {card.eyebrow}
              </span>

              <div className="relative z-10 space-y-1">
                <h3
                  className={`text-xl sm:text-[22px] font-black tracking-tight leading-[1.05] ${card.textColor}`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-[11px] font-semibold ${
                    card.textColor === "text-navy-950"
                      ? "text-navy-900/75"
                      : "text-white/80"
                  }`}
                >
                  {card.sub}
                </p>
              </div>

              <span
                className={`relative z-10 inline-flex items-center gap-1 text-[11px] font-bold ${
                  card.textColor === "text-navy-950"
                    ? "text-navy-950"
                    : "text-white"
                } opacity-85 group-hover:opacity-100`}
              >
                <span>{card.cta}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Centered "What's Coming Up" Title + CTA (Screenshot 3) */}
      <div className="relative z-10 text-center px-5 mt-4 sm:mt-6 space-y-4">
        <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-none">
          What&apos;s Coming Up
        </h2>
        <p className="text-sm sm:text-base text-slate-300/85">
          Check out our upcoming events at GPPS Sepanjang!
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => onNavigate("event")}
            className="px-7 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-95 shadow-lg"
          >
            See All Events
          </button>
        </div>
      </div>
    </section>
  );
}
