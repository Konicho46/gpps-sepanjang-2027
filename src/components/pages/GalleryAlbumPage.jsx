import { useState } from "react";
import { ArrowLeft, Images } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import DynamicGridGallery from "../gallery/DynamicGridGallery";
import GallerySlideshowModal from "../gallery/GallerySlideshowModal";
import {
  formatGalleryDate,
  getGalleryImages,
} from "../../data/galleryData";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";

export default function GalleryAlbumPage() {
  const { albumId } = useParams();
  const galleryItems = useCmsData("gallery");
  const album = galleryItems.find((item) => item.id === albumId);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  if (!album) return <Navigate to="/gallery" replace />;

  const images = getGalleryImages(album);
  const galleryGridItems = images.map((image, index) => ({
    id: `${album.id}-${index}`,
    src: image,
    title: `${album.title} ${index + 1}`,
    alt: `${album.title}, foto ${index + 1}`,
    ariaLabel: `Perbesar foto ${index + 1} dari ${images.length}: ${album.title}`,
  }));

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
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
              Momen Gereja
            </span>
            <TextReveal as="h1" delay={0.08} stagger={0.1} className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
              {album.title}
            </TextReveal>
            {album.date && (
              <p className="mt-2 text-slate-500">
                {formatGalleryDate(album.date)}
              </p>
            )}
          </div>
        </header>

        {images.length > 0 ? (
          <DynamicGridGallery
            items={galleryGridItems}
            gap={10}
            rounded="rounded-xl"
            onItemClick={setSelectedPhotoIndex}
          />
        ) : (
          <div className="rounded-3xl border border-dashed border-navy-950/20 bg-white px-6 py-14 text-center sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slateBlue-100 text-slateBlue-700">
              <Images className="h-8 w-8" />
            </div>
            <TextReveal as="h2" stagger={0.08} className="mt-5 text-2xl font-extrabold text-navy-950">
              Foto segera hadir
            </TextReveal>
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
