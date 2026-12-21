import { useMemo, useState } from "react";
import EventCard from "../EventCard";
import EventDetailsModal from "../EventDetailsModal";
import { ORDERED_EVENTS } from "../../data/events";

const CATEGORIES = ["All", ...new Set(ORDERED_EVENTS.map((event) => event.category))];

export default function EventPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(
    () =>
      activeCategory === "All"
        ? ORDERED_EVENTS
        : ORDERED_EVENTS.filter((event) => event.category === activeCategory),
    [activeCategory]
  );

  return (
    <section className="min-h-[70vh] bg-[#0b1524] px-5 py-14 text-white sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-9">
        <header className="max-w-3xl space-y-3">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">
            Church Calendar
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Upcoming Events
          </h1>
          <p className="text-lg leading-relaxed text-slate-300">
            Explore what&apos;s happening at GPPS Sepanjang. Select an event to see
            its details.
          </p>
        </header>

        <div className="flex flex-wrap gap-2" aria-label="Filter events by category">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                  isActive
                    ? "border-white/30 bg-white/20 text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredEvents.length > 0 ? (
          <div className="space-y-5">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onSelect={setSelectedEvent}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-slate-300">
            No events are available in this category.
          </p>
        )}
      </div>

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
