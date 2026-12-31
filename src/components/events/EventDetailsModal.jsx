import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CalendarDays, Clock, MapPin, X } from "lucide-react";
import { formatEventDate, normalizeEventCategory } from "../../data/events";
import EventPoster from "./EventPoster";

export default function EventDetailsModal({ event, onClose }) {
  const closeButtonRef = useRef(null);
  const closeTimerRef = useRef(null);
  const closeRequestedRef = useRef(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeModal = () => {
    if (closeRequestedRef.current) return;
    closeRequestedRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, 220);
  };

  // This modal stays mounted while event is null between opens, so reset
  // the closing state whenever a new event is shown. Without this a
  // reopened detail keeps the previous exit animation, pointer-events,
  // and disabled close button. Runs before paint to avoid an exit flash;
  // clearing the timer also cancels a pending close from the last event.
  useLayoutEffect(() => {
    if (!event) return;
    closeRequestedRef.current = false;
    window.clearTimeout(closeTimerRef.current);
    setIsClosing(false);
  }, [event]);

  useEffect(() => {
    if (!event) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === "Escape") closeModal();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [event, onClose]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  if (!event) return null;

  return (
    <div
      className={`animate-modal-backdrop fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm ${
        isClosing ? "animate-modal-backdrop-exit pointer-events-none" : ""
      }`}
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) closeModal();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-details-title"
        className={`animate-modal-panel relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/15 bg-[#111b2a] p-5 text-white shadow-2xl sm:p-8 ${
          isClosing ? "animate-modal-panel-exit" : ""
        }`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={closeModal}
          disabled={isClosing}
          aria-label="Tutup detail acara"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-6 pt-10 sm:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)] sm:items-start">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-gold-300/30 bg-gold-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
              {normalizeEventCategory(event.category)}
            </span>
            <h2
              id="event-details-title"
              className="text-3xl font-extrabold leading-tight sm:text-4xl"
            >
              {event.title}
            </h2>
            <p className="text-lg leading-relaxed text-slate-300">
              {event.description}
            </p>

            <div className="space-y-4 border-t border-white/10 pt-5 text-base text-slate-200">
              <p className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                <span>{formatEventDate(event.date)}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                <span>{event.time}</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                <span>{event.location}</span>
              </p>
            </div>
          </div>
          <EventPoster
            event={event}
            modal
            className="order-first min-h-[260px] sm:order-last"
          />
        </div>
      </section>
    </div>
  );
}
