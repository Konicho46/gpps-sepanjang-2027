import { Link } from "react-router-dom";
import { Images, MoveUpRight } from "lucide-react";
import GalleryPhoto from "../GalleryPhoto";
import {
  GALLERY_ITEMS,
  MAX_GALLERY_IMAGES,
  getGalleryImages,
} from "../../data/galleryData";

export default function GalleryPage() {
  return (
    <section className="min-h-[65vh] bg-[#0b1524] px-5 py-14 text-white sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl space-y-3">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">
            Life Together
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Church Moments
          </h1>
          <p className="text-lg leading-relaxed text-slate-300">
            Browse photos from worship, fellowship, and the many ways our church
            serves together.
          </p>
        </header>

        {GALLERY_ITEMS.length > 0 ? (
          <div className="space-y-5">
            {GALLERY_ITEMS.map((item) => {
              const images = getGalleryImages(item);
              return (
                <Link
                  key={item.id}
                  to={`/gallery/${item.id}`}
                  aria-label={`View ${item.title} album`}
                  className="group grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:border-gold-300/35 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 md:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)]"
                >
                  <div className="min-h-[220px] overflow-hidden sm:min-h-[300px]">
                    <GalleryPhoto
                      item={{
                        ...item,
                        image: images[0] || null,
                        alt: `${item.title} cover photo`,
                      }}
                      className="aspect-[4/3] h-full w-full transition duration-500 group-hover:scale-[1.03] md:aspect-auto"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                      Activity Gallery
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                      {item.title}
                    </h2>
                    {item.date && (
                      <p className="mt-2 text-slate-400">{item.date}</p>
                    )}
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">
                      {images.length > 0
                        ? `View album · ${images.length} ${
                            images.length === 1 ? "photo" : "photos"
                          }`
                        : "Album photos coming soon"}
                      <MoveUpRight className="h-4 w-4 text-gold-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/20 bg-white/[0.035] px-6 py-14 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slateBlue-500/15 text-slateBlue-200">
              <Images className="h-8 w-8" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-white">
              Gallery coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-slate-300">
              Add activity photos to{" "}
              <code className="text-gold-300">public/gallery</code> and register
              their paths in{" "}
              <code className="text-gold-300">src/data/galleryData.js</code>.
              Each album supports up to {MAX_GALLERY_IMAGES} WebP photos.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
