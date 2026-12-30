import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import EventCard from "../events/EventCard";
import EventDetailsModal from "../events/EventDetailsModal";
import { normalizeEventCategory, sortEvents } from "../../data/events";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";

gsap.registerPlugin(Flip);

export default function EventPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const listRef = useRef(null);
  const events = useCmsData("events");
  const orderedEvents = useMemo(() => sortEvents(events), [events]);
  const categories = ["Semua", "Ibadah", "Event"];

  const filteredEvents = useMemo(
    () =>
      activeCategory === "Semua"
        ? orderedEvents
        : orderedEvents.filter(
            (event) => normalizeEventCategory(event.category) === activeCategory
          ),
    [activeCategory, orderedEvents]
  );

  const applyCategoryFilter = (nextCategory) => {
    const container = listRef.current;
    if (!container) {
      setActiveCategory(nextCategory);
      return;
    }

    const items = gsap.utils.toArray(
      container.querySelectorAll("[data-event-card]")
    );
    gsap.killTweensOf(container);
    gsap.killTweensOf(items);

    const beforeHeight = container.offsetHeight;
    const state = Flip.getState(items);

    items.forEach((element) => {
      const category = normalizeEventCategory(
        element.getAttribute("data-category") || ""
      );
      element.style.display =
        nextCategory === "Semua" || category === nextCategory
          ? "block"
          : "none";
    });

    container.style.minHeight = "";
    const afterHeight = container.offsetHeight;
    container.style.minHeight = `${Math.max(beforeHeight, afterHeight)}px`;

    Flip.from(state, {
      duration: 0.6,
      scale: true,
      ease: "power1.inOut",
      stagger: 0.05,
      absolute: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.92, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power2.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.92,
          y: -12,
          duration: 0.35,
          ease: "power2.in",
        }),
      onComplete: () => {
        gsap.to(container, {
          minHeight: afterHeight,
          duration: 0.25,
          ease: "power2.out",
          onComplete: () => {
            container.style.minHeight = "";
          },
        });
      },
    });

    setActiveCategory(nextCategory);
  };

  return (
    <section className="min-h-[70vh] bg-[#f7f6f2] px-5 py-14 text-navy-950 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-9">
        <header className="max-w-3xl space-y-3">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
            Kalender Gereja
          </span>
          <TextReveal as="h1" delay={0.08} stagger={0.1} className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-6xl">
            Acara Mendatang
          </TextReveal>
          <p className="text-lg leading-relaxed text-slate-600">
            Lihat berbagai kegiatan di GPPS Sepanjang. Pilih acara untuk
            membaca informasinya.
          </p>
        </header>

        <div className="flex flex-wrap gap-2" aria-label="Saring acara berdasarkan kategori">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => applyCategoryFilter(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                  isActive
                    ? "border-navy-900/20 bg-navy-900 text-white"
                    : "border-navy-900/15 bg-white text-slate-700 hover:bg-[#efede6]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredEvents.length > 0 ? (
          <div ref={listRef} className="space-y-5">
            {orderedEvents.map((event) => (
              <div
                key={event.id}
                data-event-card
                data-category={normalizeEventCategory(event.category)}
              >
                <EventCard
                  event={event}
                  onSelect={setSelectedEvent}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-navy-900/10 bg-white p-6 text-slate-600">
            Belum ada acara dalam kategori ini.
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
