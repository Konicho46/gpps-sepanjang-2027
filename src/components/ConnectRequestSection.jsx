import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { useCmsData } from "../context/CmsContext";
import RevealOnScroll from "./RevealOnScroll";

const REQUESTS = [
  {
    title: "Menerima Yesus / Berkomitmen Kembali",
    detail:
      "Kami siap menemani Anda berbincang tentang langkah iman, mengenal Tuhan Yesus, dan bertumbuh dalam kehidupan bersama Tuhan.",
    image: "/gallery/natal-youth-2026/natalyouth-2026-2.webp",
    imageAlt: "Jemaat GPPS Sepanjang bersekutu bersama",
  },
  {
    title: "Baptisan",
    detail:
      "Sampaikan ketertarikan Anda untuk dibaptis. Tim gereja dapat menjelaskan makna baptisan dan membantu Anda mengetahui langkah persiapannya.",
    image: "/gpps-3.jpg",
    imageAlt: "Jemaat memuji Tuhan bersama dalam ibadah",
  },
  {
    title: "Bergabung Connect Group",
    detail:
      "Connect Group menjadi kesempatan untuk membangun relasi, berdoa, dan bertumbuh bersama. Hubungi kami untuk mengetahui kelompok yang sesuai.",
    image: "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-2.webp",
    imageAlt: "Jemaat berkumpul dalam kegiatan bersama",
  },
  {
    title: "Kesaksian",
    detail:
      "Kami senang mendengar cerita Anda. Hubungi gereja untuk menyampaikan kesaksian dan membicarakan cara membagikannya.",
    image: "/gpps-2.jpg",
    imageAlt: "Pelayanan firman di GPPS Sepanjang",
  },
  {
    title: "Permintaan Doa / Konseling",
    detail:
      "Jika Anda memiliki pergumulan atau membutuhkan dukungan doa, silakan hubungi gereja agar tim dapat menindaklanjuti kebutuhan Anda.",
    image: "/gallery/natal-youth-2026/natalyouth-2026-4.webp",
    imageAlt: "Jemaat mengikuti ibadah bersama",
  },
  {
    title: "Pemberkatan Pernikahan",
    detail:
      "Hubungi gereja untuk membicarakan rencana pemberkatan pernikahan serta informasi dan persiapan yang perlu diketahui.",
    image: "/gpps-5.jpg",
    imageAlt: "Jemaat merayakan momen bersama",
  },
  {
    title: "Penyerahan Anak",
    detail:
      "Kami dapat membantu Anda mengetahui lebih lanjut tentang penyerahan anak dan langkah yang perlu dipersiapkan bersama keluarga.",
    image: "/gpps-6.jpg",
    imageAlt: "Anak-anak beribadah di GPPS Sepanjang",
  },
];

function RequestDetailsModal({ request, churchEmail, onClose }) {
  const closeButtonRef = useRef(null);
  const closeTimerRef = useRef(null);
  const closeRequestedRef = useRef(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeModal = () => {
    if (closeRequestedRef.current) return;
    closeRequestedRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, 220);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (keyboardEvent) => {
      if (keyboardEvent.key === "Escape") closeModal();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  return (
    <div
      className={`animate-modal-backdrop fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm ${
        isClosing ? "animate-modal-backdrop-exit pointer-events-none" : ""
      }`}
      onMouseDown={(mouseEvent) => {
        if (mouseEvent.target === mouseEvent.currentTarget) closeModal();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="connect-request-title"
        className={`animate-modal-panel relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/60 bg-[#f7f6f2] text-navy-950 shadow-2xl ${
          isClosing ? "animate-modal-panel-exit" : ""
        }`}
      >
        <img
          src={request.image}
          alt={request.imageAlt}
          className="h-52 w-full object-cover sm:h-64"
        />
        <div className="p-6 sm:p-9">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            disabled={isClosing}
            aria-label="Tutup detail"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-navy-950/10 bg-white text-navy-800 transition hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <X className="h-5 w-5" />
          </button>
          <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-gold-800">
            Kami siap mendampingi
          </span>
          <h3
            id="connect-request-title"
            className="mt-5 pr-8 text-3xl font-extrabold leading-tight sm:text-4xl"
          >
            {request.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {request.detail}
          </p>
          <a
            href={`mailto:${churchEmail}?subject=${encodeURIComponent(`Informasi: ${request.title}`)}`}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            Hubungi gereja
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

export default function ConnectRequestSection() {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const { email: churchEmail } = useCmsData("site");

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-4 text-navy-950 sm:px-8 sm:pb-28">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
          Langkah Selanjutnya
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
          Ya, saya ingin:
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Pilih hal yang ingin Anda lakukan. Kami ingin berjalan bersama Anda
          dalam setiap langkah.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REQUESTS.map((request, index) => (
          <RevealOnScroll
            key={request.title}
            delay={(index % 3) * 80}
            className="h-full"
          >
            <button
              type="button"
              onClick={() => setSelectedRequest(request)}
              aria-label={`Lihat detail: ${request.title}`}
              className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4"
            >
              <img
                src={request.image}
                alt=""
                loading="lazy"
                className="aspect-[4/5] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <span className="mt-3 flex items-start justify-between gap-3 text-base font-bold text-navy-950 sm:text-lg">
                <span>{request.title}</span>
                <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </RevealOnScroll>
        ))}
      </div>

      {selectedRequest && (
        <RequestDetailsModal
          request={selectedRequest}
          churchEmail={churchEmail}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </section>
  );
}
