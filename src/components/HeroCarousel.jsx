import { ArrowUpRight, CalendarDays } from "lucide-react";
import { sortEvents } from "../data/events";
import { PAGE_BANNERS } from "../data/siteData";
import { useCmsData } from "../context/CmsContext";

export default function HeroCarousel({ onNavigate }) {
  const homeBanner = PAGE_BANNERS.home;
  const events = useCmsData("events");
  const upcomingEvent = sortEvents(events)[0];

  return (
    <section className="bg-[#f7f6f2] px-3 pb-8 pt-3 sm:px-5 sm:pb-12 sm:pt-5">
      <div className="relative flex min-h-[78vh] w-full flex-col justify-end overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-950 via-[#172f4e] to-slateBlue-800 shadow-xl sm:min-h-[86vh] sm:rounded-[36px]">
        {homeBanner.mediaSrc && homeBanner.mediaType === "video" && (
          <video
            src={homeBanner.mediaSrc}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}
        {homeBanner.mediaSrc && homeBanner.mediaType === "image" && (
          <img
            src={homeBanner.mediaSrc}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-0 z-[1] hero-sunbeams opacity-45" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#091525]/90 via-[#091525]/30 to-[#091525]/20" />

        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 pb-10 pt-36 sm:px-12 sm:pb-16 lg:px-16">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-gold-200 sm:text-sm">
              GPPS Sepanjang · Visi 2027
            </p>
            <h1 className="text-5xl font-black leading-[0.92] tracking-tight text-white drop-shadow-lg sm:text-7xl lg:text-8xl">
              Bertumbuh
              <br />
              Bersama.
            </h1>
            {upcomingEvent && (
              <div className="mt-7 flex flex-col gap-5 border-t border-white/30 pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-200">
                    <CalendarDays className="h-4 w-4" />
                    Acara Mendatang
                  </p>
                  <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {upcomingEvent.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("event")}
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Lihat Acara
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
