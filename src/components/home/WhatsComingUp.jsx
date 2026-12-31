import { useState } from "react";
import EventCard from "../events/EventCard";
import EventDetailsModal from "../events/EventDetailsModal";
import RevealOnScroll from "../common/RevealOnScroll";
import { sortEvents } from "../../data/events";
import { useCmsData } from "../../context/CmsContext";

export default function WhatsComingUp({ onNavigate }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const events = sortEvents(useCmsData("events")).slice(0, 2);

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
            <button
              type="button"
              onClick={() => onNavigate("acara")}
              className="rounded-full bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Lihat semua
            </button>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={80} className="overflow-hidden">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onSelect={setSelectedEvent}
                compact
              />
            ))}
          </div>
        </RevealOnScroll>
      </div>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
