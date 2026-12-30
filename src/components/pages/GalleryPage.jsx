import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { Images, MoveUpRight } from "lucide-react";
import GalleryPhoto from "../gallery/GalleryPhoto";
import {
  MAX_GALLERY_IMAGES,
  formatGalleryDate,
  getGalleryImages,
  getGalleryYear,
} from "../../data/galleryData";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";

gsap.registerPlugin(Flip);

export default function GalleryPage() {
  const galleryItems = useCmsData("gallery");
  const gridRef = useRef(null);
  const years = useMemo(
    () =>
      [
        ...new Set(
          galleryItems.map((item) => getGalleryYear(item.date)).filter(Boolean)
        ),
      ].sort((first, second) => second.localeCompare(first)),
    [galleryItems]
  );

  // Track checked years for smooth multi-filter flexbox Flip (like GSAP demo)
  const [activeYears, setActiveYears] = useState([]);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    if (years.length && !hasInitialized) {
      setActiveYears(years);
      setHasInitialized(true);
    }
  }, [years, hasInitialized]);

  const allSelected = years.length > 0 && activeYears.length === years.length;

  const applyFlipFilter = (nextYears) => {
    const container = gridRef.current;
    if (!container) {
      setActiveYears(nextYears);
      return;
    }

    const items = gsap.utils.toArray(
      container.querySelectorAll("[data-gallery-item]")
    );

    // Stop any in-flight tweens so rapid clicks stay clean
    gsap.killTweensOf(container);
    gsap.killTweensOf(items);

    const beforeHeight = container.offsetHeight;
    const state = Flip.getState(items);

    items.forEach((el) => {
      const itemYear = el.getAttribute("data-year") || "";
      const isMatch =
        !years.length ||
        nextYears.length === years.length ||
        (itemYear && nextYears.includes(itemYear));
      el.style.display = isMatch ? "flex" : "none";
    });

    // Measure natural height after toggling display so container never collapses to 0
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
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0,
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

    setActiveYears(nextYears);
  };

  const handleToggleAll = () => {
    const nextYears = allSelected ? [] : [...years];
    applyFlipFilter(nextYears);
  };

  const handleToggleYear = (year) => {
    const nextYears = activeYears.includes(year)
      ? activeYears.filter((y) => y !== year)
      : [...activeYears, year];
    applyFlipFilter(nextYears);
  };

  const emptyAfterFilter = years.length > 0 && activeYears.length === 0;

  return (
    <section className="min-h-[65vh] bg-[#f7f6f2] px-5 py-14 text-navy-950 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
            Kebersamaan
          </span>
          <TextReveal as="h1" delay={0.08} stagger={0.1} className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
            Momen Gereja
          </TextReveal>
          <p className="text-base leading-relaxed text-slate-600">
            Lihat foto ibadah, persekutuan, dan berbagai kegiatan pelayanan
            gereja kami.
          </p>
        </header>

        {galleryItems.length > 0 ? (
          <div>
            {years.length > 0 && (
              <div
                aria-label="Filter tahun galeri"
                className="mb-8 flex flex-wrap items-center gap-2.5"
              >
                <label className="relative inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-navy-950/20 px-5 py-2 text-sm font-bold transition hover:border-navy-950/50">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={handleToggleAll}
                    className="sr-only"
                  />
                  <span
                    className={`transition-colors ${
                      allSelected ? "opacity-0" : "text-navy-950"
                    }`}
                  >
                    Semua tahun
                  </span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-navy-950 text-white transition-opacity duration-200 ${
                      allSelected ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    Semua tahun
                  </span>
                </label>

                {years.map((year) => {
                  const checked = activeYears.includes(year);
                  return (
                    <label
                      key={year}
                      className="relative inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-navy-950/20 px-5 py-2 text-sm font-bold transition hover:border-navy-950/50"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleYear(year)}
                        className="sr-only"
                      />
                      <span
                        className={`transition-colors ${
                          checked ? "opacity-0" : "text-navy-950"
                        }`}
                      >
                        {year}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-navy-950 text-white transition-opacity duration-200 ${
                          checked ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {year}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}

            <div
              ref={gridRef}
              className="relative z-10 flex flex-wrap justify-start gap-5"
            >
              {galleryItems.map((item) => {
                const images = getGalleryImages(item);
                const itemYear = getGalleryYear(item.date);
                return (
                  <Link
                    key={item.id}
                    data-gallery-item
                    data-year={itemYear}
                    to={`/gallery/${item.id}`}
                    aria-label={`Lihat album ${item.title}`}
                    className="group flex w-full flex-col overflow-hidden rounded-3xl border border-navy-950/10 bg-white text-left shadow-[0_12px_35px_rgba(15,33,56,0.08)] transition-shadow duration-300 hover:border-navy-950/20 hover:shadow-[0_18px_42px_rgba(15,33,56,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 md:w-[calc(50%-0.625rem)]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <GalleryPhoto
                        item={{
                          ...item,
                          image: images[0] || null,
                          alt: `${item.title}, foto sampul`,
                        }}
                        className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
                          {itemYear || "Galeri Aktivitas"}
                        </span>
                        <TextReveal as="h2" stagger={0.08} className="mt-2 text-2xl font-extrabold leading-tight text-navy-950">
                          {item.title}
                        </TextReveal>
                        {item.date && (
                          <p className="mt-1.5 text-sm text-slate-500">
                            {formatGalleryDate(item.date)}
                          </p>
                        )}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy-800">
                        {images.length > 0
                          ? `Lihat album · ${images.length} foto`
                          : "Foto album segera hadir"}
                        <MoveUpRight className="h-4 w-4 text-gold-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {emptyAfterFilter && (
              <p className="mt-6 rounded-2xl border border-navy-950/10 bg-white p-6 text-slate-600">
                Tidak ada filter tahun yang dipilih. Klik{" "}
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="font-bold text-navy-950 underline"
                >
                  Semua tahun
                </button>{" "}
                untuk menampilkan kembali semua album.
              </p>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-navy-950/20 bg-white px-6 py-14 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slateBlue-100 text-slateBlue-700">
              <Images className="h-8 w-8" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-navy-950">
              Galeri segera hadir
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-slate-600">
              Album dan foto dapat ditambahkan melalui CMS administrator.
              Setiap album mendukung hingga {MAX_GALLERY_IMAGES} foto WebP.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
