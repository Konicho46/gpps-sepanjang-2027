import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import EventCard from "./EventCard";
import EventDetailsModal from "./EventDetailsModal";
import RevealOnScroll from "./RevealOnScroll";
import { sortEvents } from "../data/events";
import { useCmsData } from "../context/CmsContext";

export default function WhatsComingUp({ onNavigate }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activePage, setActivePage] = useState(0);
  const [slideDirection, setSlideDirection] = useState("right");
  const events = sortEvents(useCmsData("events")).slice(0, 4);
  const pageCount = Math.ceil(events.length / 2);
  const visibleEvents = events.slice(activePage * 2, activePage * 2 + 2);

  const selectPage = (page, direction) => {
    if (page === activePage) return;
    setSlideDirection(direction);
    setActivePage(page);
  };

  const movePage = (direction) => {
    const nextPage = (activePage + direction + pageCount) % pageCount;
    selectPage(nextPage, direction > 0 ? "right" : "left");
  };

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2] px-5 py-16 sm:px-8 sm:py-24">
      <div className="relative z-10 mx-auto max-w-6xl space-y-9">
        <RevealOnScroll className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
              Agenda Gereja
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
              Acara Mendatang
            </h2>
            <p className="max-w-2xl text-base text-slate-600">
              Jangan lewatkan momen untuk beribadah, bersekutu, dan bertumbuh bersama keluarga besar GPPS Sepanjang.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("event")}
            className="w-fit rounded-full border border-navy-950/15 bg-white px-6 py-3 text-sm font-bold text-navy-950 shadow-sm transition hover:border-navy-950/30 hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Lihat Semua Acara
          </button>
        </RevealOnScroll>

        <RevealOnScroll delay={90} className="min-w-0">
          <div
            key={activePage}
            className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
              slideDirection === "right"
                ? "animate-event-slide-from-right"
                : "animate-event-slide-from-left"
            }`}
          >
            {visibleEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onSelect={setSelectedEvent}
                compact
              />
            ))}
          </div>
        </RevealOnScroll>

        {pageCount > 1 && (
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2" aria-label="Halaman acara">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() =>
                    selectPage(index, index > activePage ? "right" : "left")
                  }
                  aria-label={`Tampilkan kelompok acara ${index + 1}`}
                  aria-current={index === activePage ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activePage
                      ? "w-7 bg-navy-900"
                      : "w-2.5 bg-navy-900/25 hover:bg-navy-900/50"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => movePage(-1)}
                aria-label="Acara sebelumnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 shadow-sm transition hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => movePage(1)}
                aria-label="Acara berikutnya"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 shadow-sm transition hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
