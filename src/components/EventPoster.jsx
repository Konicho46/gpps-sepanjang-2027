import { useEffect, useState } from "react";
import { formatEventDate } from "../data/events";

const POSTER_STYLES = {
  Special: "from-[#8f2e35] via-[#682026] to-[#1d1720]",
  Worship: "from-[#c48a2a] via-[#8f5d1a] to-[#282116]",
  Community: "from-[#3c5f85] via-[#26415e] to-[#101a28]",
};

export default function EventPoster({ event, className = "", modal = false }) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [event.image]);

  const sizeClass = modal
    ? "aspect-[3/4]"
    : "aspect-[4/3] md:aspect-auto";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl ${sizeClass} ${className}`}
    >
      {event.image && !imageFailed ? (
        <img
          src={event.image}
          alt={`${event.title} event poster`}
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`${event.title} digital poster preview`}
          className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br p-6 text-white sm:p-8 ${
            POSTER_STYLES[event.category] || POSTER_STYLES.Community
          }`}
        >
          <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-60" />
          <div className="relative z-10 flex items-start justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              GPPS Sepanjang
            </span>
            <span className="rounded-full border border-white/25 bg-black/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              {event.category}
            </span>
          </div>
          <div className="relative z-10 max-w-sm space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-200">
              {formatEventDate(event.date)} · {event.time}
            </p>
            <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              {event.title}
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-white/80">
              {event.location}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
