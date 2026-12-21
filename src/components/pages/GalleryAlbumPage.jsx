import { useState } from "react";
import { ArrowLeft, Images, Maximize2 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import GalleryPhoto from "../GalleryPhoto";
import GallerySlideshowModal from "../GallerySlideshowModal";
import { getGalleryImages } from "../../data/galleryData";
import { useCmsData } from "../../context/CmsContext";

export default function GalleryAlbumPage() {
  const { albumId } = useParams();
  const galleryItems = useCmsData("gallery");
  const album = galleryItems.find((item) => item.id === albumId);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  if (!album) return <Navigate to="/gallery" replace />;

  const images = getGalleryImages(album);

  return (
    <section className="min-h-[65vh] bg-[#f7f6f2] px-5 py-10 text-navy-950 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/gallery"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-navy-950/15 bg-white px-4 py-2 text-sm font-bold text-navy-800 shadow-sm transition hover:border-gold-500/50 hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Semua momen
        </Link>

        <header className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
              Momen Gereja
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
              {album.title}
            </h1>
            {album.date && (
              <p className="mt-2 text-slate-500">{album.date}</p>
            )}
          </div>
          <p className="text-sm font-semibold text-slate-600">
            {images.length} / 10 foto WebP
          </p>
        </header>

        {images.length > 0 ? (
          <div className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedPhotoIndex(index)}
                aria-label={`Perbesar foto ${index + 1} dari ${images.length}: ${album.title}`}
                className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-navy-950/10 bg-white text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:mb-4"
              >
                <GalleryPhoto
                  item={{
                    ...album,
                    image,
                    alt: `${album.title}, foto ${index + 1}`,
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
          <div className="rounded-3xl border border-dashed border-navy-950/20 bg-white px-6 py-14 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slateBlue-100 text-slateBlue-700">
              <Images className="h-8 w-8" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-navy-950">
              Foto segera hadir
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-slate-600">
              Tambahkan hingga sepuluh foto WebP ke album ini melalui{" "}
              <code className="text-gold-700">src/data/galleryData.js</code>.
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
