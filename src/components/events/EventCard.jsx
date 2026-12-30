import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { formatEventDate, normalizeEventCategory } from "../../data/events";
import EventPoster from "./EventPoster";

export default function EventCard({ event, onSelect, compact = false }) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => onSelect(event)}
        aria-label={`Lihat detail acara ${event.title}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-navy-950/10 bg-white text-left shadow-[0_12px_35px_rgba(15,33,56,0.08)] transition duration-300 hover:-translate-y-1 hover:border-navy-950/20 hover:shadow-[0_18px_42px_rgba(15,33,56,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
      >
        <div className="h-48 w-full p-2.5 sm:h-56">
          <EventPoster
            event={event}
            className="h-full rounded-[20px]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 pt-2 sm:p-6 sm:pt-2">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#f1eee5] px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy-800">
              {event.featured ? "Acara Terbaru" : normalizeEventCategory(event.category)}
            </span>
            <span className="text-sm font-semibold text-slate-500">
              {formatEventDate(event.date)}
            </span>
          </div>
          <h3 className="text-2xl font-extrabold leading-tight text-navy-950 sm:text-3xl">
            {event.title}
          </h3>
          <p className="mt-3 line-clamp-3 flex-grow text-base leading-relaxed text-slate-600">
            {event.description}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 border-t border-navy-950/10 pt-4 text-sm font-bold text-navy-800 transition group-hover:text-gold-700">
            {event.time} · {event.location}
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      aria-label={`Lihat detail acara ${event.title}`}
      className="group grid min-h-[330px] w-full grid-cols-1 overflow-hidden rounded-3xl border border-navy-950/10 bg-white text-left shadow-[0_12px_35px_rgba(15,33,56,0.08)] transition duration-300 hover:-translate-y-1 hover:border-navy-950/20 hover:shadow-[0_18px_42px_rgba(15,33,56,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.82fr)]"
    >
      <div className="flex flex-col p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              event.featured
                ? "border-gold-500/25 bg-gold-100 text-gold-800"
                : "border-navy-950/10 bg-[#f7f6f2] text-slate-600"
            }`}
          >
            {event.featured ? "Acara Terbaru" : normalizeEventCategory(event.category)}
          </span>
          <span className="text-sm font-semibold text-slate-500">
            {formatEventDate(event.date)}
          </span>
        </div>

        <h3 className="text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl">
          {event.title}
        </h3>
        <p className="mt-4 flex-grow text-base leading-relaxed text-slate-700 sm:text-lg">
          {event.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-navy-950/10 pt-4 text-sm text-slate-700">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-gold-700" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-gold-700" />
            {event.location}
          </span>
        </div>

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy-800 transition group-hover:text-gold-700">
          Lihat detail acara
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <div className="min-h-[230px] p-3 sm:p-4 md:min-h-[330px]">
        <EventPoster
          event={event}
          className="h-full min-h-[230px] rounded-2xl md:min-h-[298px]"
        />
      </div>
    </button>
  );
}
