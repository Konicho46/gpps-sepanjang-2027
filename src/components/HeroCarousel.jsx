import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import EventDetailsModal from "./EventDetailsModal";
import { HOMEPAGE_EVENTS } from "../data/events";
import { PAGE_BANNERS } from "../data/siteData";

function formatHeroDate(date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${date}T00:00:00Z`));
  const part = (type) => parts.find((item) => item.type === type)?.value;
  return `${part("day")} ${part("month")?.toUpperCase()} ${part("year")}`;
}

export default function HeroCarousel() {
  const homeBanner = PAGE_BANNERS.home;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const currentEvent = HOMEPAGE_EVENTS[currentIndex];

  const goPrev = useCallback(() => {
    setCurrentIndex((index) =>
      index === 0 ? HOMEPAGE_EVENTS.length - 1 : index - 1
    );
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((index) =>
      index === HOMEPAGE_EVENTS.length - 1 ? 0 : index + 1
    );
  }, []);

  useEffect(() => {
    if (
      HOMEPAGE_EVENTS.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const timer = window.setInterval(goNext, 7000);
    return () => window.clearInterval(timer);
  }, [goNext]);

  if (!currentEvent) return null;

  return (
    <section className="bg-[#0b1524]">
      <div className="relative flex min-h-[88vh] w-full flex-col justify-end overflow-hidden rounded-b-[28px] bg-gradient-to-br from-navy-950 via-[#172f4e] to-slateBlue-800 shadow-2xl sm:min-h-[94vh] sm:rounded-b-[40px]">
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
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-0 z-[1] hero-sunbeams opacity-75" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#091525]/85 via-[#091525]/35 to-[#091525]/45" />

        <div className="relative z-20 mx-auto w-full max-w-5xl px-7 pb-10 pt-32 sm:px-10 sm:pb-14">
          <div className="relative">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous event"
              className="absolute -left-5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-950/20 bg-white text-navy-950 shadow-xl transition hover:bg-gold-50 active:scale-90 sm:-left-6 sm:h-12 sm:w-12"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next event"
              className="absolute -right-5 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-navy-950/20 bg-white text-navy-950 shadow-xl transition hover:bg-gold-50 active:scale-90 sm:-right-6 sm:h-12 sm:w-12"
            >
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="overflow-hidden rounded-[24px] border border-white/50 bg-[#e6dfd2]/95 text-navy-950 shadow-2xl backdrop-blur-md sm:rounded-[32px]">
              <div className="flex items-center justify-between px-7 pb-1 pt-6 sm:px-10 sm:pt-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-navy-900/75">
                  What&apos;s On
                </span>
                <div className="flex items-center gap-2">
                  {HOMEPAGE_EVENTS.map((event, index) => (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => setCurrentIndex(index)}
                      aria-label={`Show event ${index + 1}: ${event.title}`}
                      aria-current={index === currentIndex ? "true" : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "w-6 bg-navy-950"
                          : "w-2 bg-navy-950/30 hover:bg-navy-950/60"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {HOMEPAGE_EVENTS.map((event) => (
                  <article
                    key={event.id}
                    className="flex w-full shrink-0 flex-col justify-between gap-6 px-7 pb-7 pt-2 md:flex-row md:items-end sm:px-10 sm:pb-9"
                  >
                    <div className="max-w-xl space-y-2">
                      <p className="text-sm font-bold uppercase tracking-wider text-slateBlue-700">
                        {formatHeroDate(event.date)} · {event.time}
                      </p>
                      <h1 className="text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
                        {event.title}
                      </h1>
                      <p className="text-base font-medium leading-snug text-navy-900/80 sm:text-lg">
                        {event.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      className="shrink-0 rounded-full bg-navy-950 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-lg transition hover:bg-slateBlue-700 active:scale-95"
                    >
                      View Event Details
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
