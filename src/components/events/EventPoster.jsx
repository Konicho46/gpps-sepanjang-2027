import { useEffect, useState } from "react";
import { normalizeEventCategory } from "../../data/events";

const POSTER_STYLES = {
  Event: "from-[#8f2e35] via-[#682026] to-[#1d1720]",
  Ibadah: "from-[#c48a2a] via-[#8f5d1a] to-[#282116]",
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
          alt={`Poster acara ${event.title}`}
          onError={() => setImageFailed(true)}
          loading={modal ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Latar poster digital ${event.title}`}
          className={`absolute inset-0 bg-gradient-to-br ${
            POSTER_STYLES[normalizeEventCategory(event.category)]
          }`}
        >
          <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-60" />
        </div>
      )}
    </div>
  );
}
