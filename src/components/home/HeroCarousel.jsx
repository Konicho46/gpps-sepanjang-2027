import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sortEvents } from "../../data/events";
import { PAGE_BANNERS } from "../../data/siteData";
import { useCmsData } from "../../context/CmsContext";

export default function HeroCarousel({ onNavigate }) {
  const homeBanner = PAGE_BANNERS.home;
  const events = useCmsData("events");
  const home = useCmsData("home");
  const upcomingEvent = sortEvents(events)[0];
  const cmsImages = Array.isArray(home.heroImages)
    ? home.heroImages.filter((image) => typeof image === "string" && image.trim())
    : [];
  const images =
    cmsImages.length > 0
      ? cmsImages
      : homeBanner.mediaType === "image" && homeBanner.mediaSrc
        ? [homeBanner.mediaSrc]
        : [];
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState("next");
  const touchStartX = useRef(null);

  const moveImage = (direction) => {
    if (images.length < 2) return;
    setSlideDirection(direction > 0 ? "next" : "previous");
    setActiveImageIndex((current) =>
      (current + direction + images.length) % images.length
    );
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const distance = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 50) return;
    moveImage(distance < 0 ? 1 : -1);
  };

  useEffect(() => {
    setActiveImageIndex(0);
  }, [images.join("|")]);

  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setSlideDirection("next");
      setActiveImageIndex((current) => (current + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section className="w-full bg-[#091525]">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-navy-950 via-[#172f4e] to-slateBlue-800"
      >
        {cmsImages.length === 0 && homeBanner.mediaSrc && homeBanner.mediaType === "video" && (
          <video
            src={homeBanner.mediaSrc}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}
        {(homeBanner.mediaSrc && homeBanner.mediaType === "image" || images.length > 0) &&
          images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt=""
              aria-hidden="true"
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              className={`hero-carousel-image absolute inset-0 z-0 h-full w-full object-cover ${
                index === activeImageIndex ? "is-active" : ""
              } ${index === activeImageIndex ? `hero-slide-${slideDirection}` : ""}`}
            />
          ))}
        <div className="pointer-events-none absolute inset-0 z-[1] hero-sunbeams opacity-45" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#091525]/90 via-[#091525]/30 to-[#091525]/20" />
        {images.length > 1 && (
          <div className="absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 gap-2 sm:right-8 sm:flex">
            <button
              type="button"
              onClick={() => moveImage(-1)}
              aria-label="Foto sebelumnya"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-navy-950/35 text-white shadow-lg backdrop-blur-md transition hover:bg-navy-950/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => moveImage(1)}
              aria-label="Foto berikutnya"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-navy-950/35 text-white shadow-lg backdrop-blur-md transition hover:bg-navy-950/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        )}

        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 pb-10 pt-36 sm:px-12 sm:pb-16 lg:px-16">
          <div className="max-w-3xl">
            <h1 className="font-script text-6xl font-bold leading-[0.95] tracking-normal text-white drop-shadow-lg sm:text-8xl lg:text-9xl">
              Bertumbuh
              <br />
              Bersama.
            </h1>
            {upcomingEvent && (
              <div className="mt-7 flex flex-col gap-5 border-t border-white/30 pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-200">
                    <CalendarDays className="h-4 w-4" />
                    Acara Mendatang
                  </p>
                  <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {upcomingEvent.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("acara")}
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Lihat Acara
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
