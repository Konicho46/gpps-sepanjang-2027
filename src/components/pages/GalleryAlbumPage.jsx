import { useState } from "react";
import { ArrowLeft, Images, Maximize2 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import GalleryPhoto from "../GalleryPhoto";
import GallerySlideshowModal from "../GallerySlideshowModal";
import {
  GALLERY_ITEMS,
  getGalleryImages,
} from "../../data/galleryData";

export default function GalleryAlbumPage() {
  const { albumId } = useParams();
  const album = GALLERY_ITEMS.find((item) => item.id === albumId);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  if (!album) return <Navigate to="/gallery" replace />;

  const images = getGalleryImages(album);

  return (
    <section className="min-h-[65vh] bg-[#0b1524] px-5 py-10 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/gallery"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-bold text-slate-200 transition hover:border-gold-300/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
        >
          <ArrowLeft className="h-4 w-4" />
          All moments
        </Link>

        <header className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-300">
              Church Moments
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              {album.title}
            </h1>
            {album.date && (
              <p className="mt-2 text-slate-400">{album.date}</p>
            )}
          </div>
          <p className="text-sm font-semibold text-slate-300">
            {images.length} / 10 WebP {images.length === 1 ? "photo" : "photos"}
          </p>
        </header>

        {images.length > 0 ? (
          <div className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedPhotoIndex(index)}
                aria-label={`Open photo ${index + 1} of ${images.length}: ${album.title}`}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:mb-4"
              >
                <GalleryPhoto
                  item={{
                    ...album,
                    image,
                    alt: `${album.title}, photo ${index + 1}`,
                  }}
                  className="block h-auto w-full transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/45 text-white backdrop-blur-sm">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/20 bg-white/[0.035] px-6 py-14 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slateBlue-500/15 text-slateBlue-200">
              <Images className="h-8 w-8" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold">
              Photos coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-slate-300">
              Add up to ten WebP photos to this album in{" "}
              <code className="text-gold-300">src/data/galleryData.js</code>.
            </p>
          </div>
        )}
      </div>

      {selectedPhotoIndex !== null && (
        <GallerySlideshowModal
          key={album.id}
          item={album}
          initialIndex={selectedPhotoIndex}
          onClose={() => setSelectedPhotoIndex(null)}
        />
      )}
    </section>
  );
}
