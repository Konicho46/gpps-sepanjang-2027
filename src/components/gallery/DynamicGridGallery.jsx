import { Maximize2 } from "lucide-react";

export default function DynamicGridGallery({
  items = [],
  gap = 10,
  rounded = "rounded-xl",
  onItemClick,
  className = "",
}) {
  if (!items.length) return null;

  return (
    <div
      className={`masonry-gallery select-none ${className}`}
      style={{
        columnGap: `${gap}px`,
      }}
    >
      {items.map((item, index) => (
        <button
          key={item.id || index}
          type="button"
          onClick={() => onItemClick?.(index)}
          aria-label={item.ariaLabel || item.alt || `Perbesar foto ${index + 1}`}
          className={`masonry-gallery-item group relative mb-[${gap}px] block w-full overflow-hidden bg-navy-950/10 text-left ${rounded} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500`}
          style={{ marginBottom: `${gap}px` }}
        >
          <img
            src={item.src}
            alt={item.alt || item.title || ""}
            loading={index < 6 ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full object-cover"
          />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm sm:h-9 sm:w-9">
            <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </span>
        </button>
      ))}
    </div>
  );
}
