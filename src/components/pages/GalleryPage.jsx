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
    <section className="min-h-[65vh] bg-[#f7f6f2] px-5 py-14 text-navy-950 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl space-y-3">
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
            Kebersamaan
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-6xl">
            Momen Gereja
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            Lihat foto ibadah, persekutuan, dan berbagai kegiatan pelayanan
            gereja kami.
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
                  aria-label={`Lihat album ${item.title}`}
                  className="group grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-navy-950/10 bg-white text-left shadow-[0_12px_35px_rgba(15,33,56,0.08)] transition duration-300 hover:-translate-y-1 hover:border-navy-950/20 hover:shadow-[0_18px_42px_rgba(15,33,56,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 md:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)]"
                >
                  <div className="min-h-[220px] overflow-hidden sm:min-h-[300px]">
                    <GalleryPhoto
                      item={{
                        ...item,
                        image: images[0] || null,
                        alt: `${item.title}, foto sampul`,
                      }}
                      className="aspect-[4/3] h-full w-full transition duration-500 group-hover:scale-[1.03] md:aspect-auto"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
                      Galeri Aktivitas
                    </span>
                    <h2 className="mt-3 text-2xl font-extrabold leading-tight text-navy-950 sm:text-3xl">
                      {item.title}
                    </h2>
                    {item.date && (
                      <p className="mt-2 text-slate-500">{item.date}</p>
                    )}
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-800">
                      {images.length > 0
                        ? `Lihat album · ${images.length} foto`
                        : "Foto album segera hadir"}
                      <MoveUpRight className="h-4 w-4 text-gold-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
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
              Tambahkan foto kegiatan ke{" "}
              <code className="text-gold-700">public/gallery</code> dan daftarkan
              dan masukkan lokasinya ke{" "}
              <code className="text-gold-700">src/data/galleryData.js</code>.
              Setiap album mendukung hingga {MAX_GALLERY_IMAGES} foto WebP.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
