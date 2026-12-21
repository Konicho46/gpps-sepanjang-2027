import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { formatEventDate } from "../data/events";
import EventPoster from "./EventPoster";

export default function EventCard({ event, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      aria-label={`View details for ${event.title}`}
      className="group grid min-h-[330px] w-full grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:border-gold-300/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.82fr)]"
    >
      <div className="flex flex-col p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              event.featured
                ? "border-gold-300/35 bg-gold-400/15 text-gold-300"
                : "border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            {event.featured ? "Latest Event" : event.category}
          </span>
          <span className="text-sm font-semibold text-slate-400">
            {formatEventDate(event.date)}
          </span>
        </div>

        <h3 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          {event.title}
        </h3>
        <p className="mt-4 flex-grow text-base leading-relaxed text-slate-300 sm:text-lg">
          {event.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-gold-300" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-gold-300" />
            {event.location}
          </span>
        </div>

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-300 transition group-hover:text-gold-200">
          View event details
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
