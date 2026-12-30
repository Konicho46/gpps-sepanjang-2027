import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import EventCard from "../events/EventCard";
import EventDetailsModal from "../events/EventDetailsModal";
import RevealOnScroll from "../common/RevealOnScroll";
import { sortEvents } from "../../data/events";
import { useCmsData } from "../../context/CmsContext";

export default function WhatsComingUp({ onNavigate }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activePage, setActivePage] = useState(0);
  const events = sortEvents(useCmsData("events")).slice(0, 6);
  const pageSize = 2;
  const pages = [];
  for (let i = 0; i < events.length; i += pageSize) {
    pages.push(events.slice(i, i + pageSize));
  }
  const pageCount = pages.length;

  const movePage = (direction) => {
    if (pageCount <= 1) return;
    setActivePage((prev) => (prev + direction + pageCount) % pageCount);
  };

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2] px-5 py-16 sm:px-8 sm:py-24">
      <div className="relative z-10 mx-auto max-w-6xl">
        <RevealOnScroll className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-navy-950/10 pb-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
              Acara Mendatang
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Beribadah, bersekutu, dan bertumbuh bersama di GPPS Sepanjang.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {pageCount > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => movePage(-1)}
                  aria-label="Acara sebelumnya"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 transition hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => movePage(1)}
                  aria-label="Acara berikutnya"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 transition hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => onNavigate("event")}
              className="rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Lihat semua
            </button>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={80} className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translate3d(-${activePage * 100}%, 0, 0)` }}
          >
            {pages.map((group, pageIndex) => (
              <div
                key={pageIndex}
                className="grid w-full shrink-0 grid-cols-1 gap-5 md:grid-cols-2"
              >
                {group.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onSelect={setSelectedEvent}
                    compact
                  />
                ))}
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {pageCount > 1 && (
          <div
            className="mt-6 flex items-center justify-center gap-2"
            aria-label="Halaman acara"
          >
            {pages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActivePage(index)}
                aria-label={`Tampilkan kelompok acara ${index + 1}`}
                aria-current={index === activePage ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activePage
                    ? "w-6 bg-navy-950"
                    : "w-2 bg-navy-950/20 hover:bg-navy-950/45"
                }`}
              />
            ))}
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
