import { useState } from "react";
import EventCard from "./EventCard";
import EventDetailsModal from "./EventDetailsModal";
import { HOMEPAGE_EVENTS } from "../data/events";

export default function WhatsComingUp({ onNavigate }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section className="relative overflow-hidden bg-[#0b1524] px-5 py-16 sm:px-8 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[260px] w-[780px] -translate-x-1/2 rounded-full bg-slateBlue-600/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-9">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">
              What&apos;s Coming Up
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Upcoming Events
            </h2>
            <p className="max-w-2xl text-base text-slate-300">
              Find a gathering to worship, connect, and grow with our church family.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("event")}
            className="w-fit rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            View all events
          </button>
        </div>

        <div className="space-y-5">
          {HOMEPAGE_EVENTS.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelect={setSelectedEvent}
            />
          ))}
        </div>
      </div>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
