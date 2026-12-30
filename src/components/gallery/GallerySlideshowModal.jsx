import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import GalleryPhoto from "./GalleryPhoto";
import { getGalleryImages } from "../../data/galleryData";

export default function GallerySlideshowModal({
  item,
  initialIndex = 0,
  onClose,
}) {
  const images = getGalleryImages(item);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const closeButtonRef = useRef(null);
  const touchStartX = useRef(null);
  const activeImage = images[activeIndex];
  const hasMultipleImages = images.length > 1;
  const photoItem = { ...item, image: activeImage || null };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === "Escape") onClose();
      if (!hasMultipleImages) return;
      if (keyboardEvent.key === "ArrowRight") {
        setActiveIndex((index) => (index + 1) % images.length);
      }
      if (keyboardEvent.key === "ArrowLeft") {
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasMultipleImages, images.length, onClose]);

  const moveSlide = (direction) => {
    setActiveIndex(
      (index) => (index + direction + images.length) % images.length
    );
  };

  const handleTouchEnd = (touchEvent) => {
    if (touchStartX.current === null) return;

    const swipeDistance =
      touchEvent.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(swipeDistance) >= 50 && hasMultipleImages) {
      moveSlide(swipeDistance < 0 ? 1 : -1);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, foto ${activeIndex + 1} dari ${images.length}`}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90"
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) onClose();
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Tutup foto"
        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-6 w-6" />
      </button>

      <div
        className="relative flex h-full w-full touch-pan-y items-center justify-center"
        onTouchStart={(touchEvent) => {
          touchStartX.current = touchEvent.touches[0].clientX;
        }}
        onTouchEnd={handleTouchEnd}
      >
        <GalleryPhoto
          item={photoItem}
          fit="contain"
          className="h-auto max-h-[94vh] w-auto max-w-[94vw] select-none"
        />
        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={() => moveSlide(-1)}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => moveSlide(1)}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
