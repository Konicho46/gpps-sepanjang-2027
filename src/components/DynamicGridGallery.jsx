import { useState } from "react";
import { Maximize2 } from "lucide-react";

/**
 * DynamicGridGallery — adapted from @uselayouts/dynamic-grid-gallery.
 * Interactive expandable CSS Grid gallery where hovering any cell smoothly
 * expands its row and column while gently shrinking neighbors.
 * Supports any number of items (default 3 columns on desktop).
 */
export default function DynamicGridGallery({
  items = [],
  gap = 10,
  expandFactor = 1.95,
  rounded = "rounded-xl",
  onItemClick,
  className = "",
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!items.length) return null;

  const cols = items.length === 1 ? 1 : items.length === 2 ? 2 : 3;
  const rows = Math.ceil(items.length / cols);

  const getGridTemplate = () => {
    // Always output explicit track lists (never `repeat(...)`) so CSS can smoothly
    // interpolate on BOTH first hover (null -> index) and mouse leave (index -> null).
    if (hoveredIndex === null || items.length === 1) {
      return {
        gridTemplateColumns: Array.from({ length: cols }, () => "1fr").join(" "),
        gridTemplateRows: Array.from({ length: rows }, () => "1fr").join(" "),
      };
    }

    const hoveredRow = Math.floor(hoveredIndex / cols);
    const hoveredCol = hoveredIndex % cols;

    const rowTemplates = Array.from({ length: rows }, (_, r) =>
      r === hoveredRow ? `${expandFactor}fr` : "0.9fr"
    ).join(" ");

    const colTemplates = Array.from({ length: cols }, (_, c) =>
      c === hoveredCol ? `${expandFactor}fr` : "0.9fr"
    ).join(" ");

    return {
      gridTemplateColumns: colTemplates,
      gridTemplateRows: rowTemplates,
    };
  };

  const gridStyles = getGridTemplate();
  // Give each row a generous height proportional to the classic 3x2 aspect-[3/2] feel
  const containerHeight =
    rows === 1
      ? "h-[320px] sm:h-[420px]"
      : rows === 2
      ? "h-[460px] sm:h-[620px]"
      : "h-[620px] sm:h-[820px]";

  return (
    <div
      className={`relative w-full select-none ${className}`}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* Mobile: clean 2-column grid for comfortable tapping */}
      <div
        className="grid grid-cols-2 sm:hidden"
        style={{ gap: `${gap}px` }}
      >
        {items.map((item, index) => (
          <button
            key={item.id || index}
            type="button"
            onClick={() => onItemClick?.(index)}
            aria-label={item.ariaLabel || item.alt || `Perbesar foto ${index + 1}`}
            className={`group relative aspect-[4/3] w-full overflow-hidden bg-navy-950/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${rounded}`}
          >
            <img
              src={item.src}
              alt={item.alt || item.title || ""}
              loading={index < 4 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/40 via-transparent to-transparent p-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Desktop / Tablet: interactive expandable Dynamic Grid */}
      <div
        className={`hidden w-full transition-[grid-template-columns,grid-template-rows] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:grid ${containerHeight}`}
        style={{
          gridTemplateColumns: gridStyles.gridTemplateColumns,
          gridTemplateRows: gridStyles.gridTemplateRows,
          gap: `${gap}px`,
          willChange: "grid-template-columns, grid-template-rows",
        }}
      >
        {items.map((item, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <button
              key={item.id || index}
              type="button"
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              onClick={() => onItemClick?.(index)}
              aria-label={item.ariaLabel || item.alt || `Perbesar foto ${index + 1}`}
              className={`group relative h-full w-full cursor-pointer overflow-hidden bg-neutral-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${rounded}`}
            >
              <img
                src={item.src}
                alt={item.alt || item.title || ""}
                loading={index < 3 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.98] contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle ambient lighting vignette */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 transition-opacity duration-300 ${
                  isHovered ? "opacity-0" : "opacity-40"
                }`}
              />
              {/* Expand button hint on hover */}
              <span
                className={`pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm transition-opacity duration-300 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
