import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { useCmsData } from "../context/CmsContext";
import RevealOnScroll from "./RevealOnScroll";

function toWhatsAppNumber(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits;
}

function RequestDetailsModal({ request, churchEmail, whatsappPhone, onClose }) {
  const closeButtonRef = useRef(null);
  const closeTimerRef = useRef(null);
  const closeRequestedRef = useRef(false);
  const [isClosing, setIsClosing] = useState(false);
  const whatsappNumber = toWhatsAppNumber(whatsappPhone);
  const contactUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Shalom, saya ingin bertanya tentang ${request.title}.`
      )}`
    : `mailto:${churchEmail}?subject=${encodeURIComponent(
        `Informasi: ${request.title}`
      )}`;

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
        {request.image && (
          <img
            src={request.image}
            alt={request.imageAlt}
            className="h-52 w-full object-cover sm:h-64"
          />
        )}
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
            href={contactUrl}
            target={whatsappNumber ? "_blank" : undefined}
            rel={whatsappNumber ? "noreferrer" : undefined}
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
  const { email: churchEmail, whatsappPhone } = useCmsData("site");
  const { eyebrow, title, description, requests } = useCmsData("connect");

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-4 text-navy-950 sm:px-8 sm:pb-28">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <span className="text-sm font-bold uppercase tracking-[0.18em] text-gold-700">
          {eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {requests.map((request, index) => (
          <RevealOnScroll
            key={request.id}
            delay={(index % 3) * 80}
            className="h-full"
          >
            <button
              type="button"
              onClick={() => setSelectedRequest(request)}
              aria-label={`Lihat detail: ${request.title}`}
              className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4"
            >
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-[#e7e3da]">
                {request.image && (
                  <img
                    src={request.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
                  />
                )}
                <span className="connect-request-card-overlay absolute inset-0 flex items-end justify-between gap-3 rounded-xl p-5 text-left text-lg font-bold text-white sm:p-6 sm:text-xl">
                  <span>{request.title}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </span>
            </button>
          </RevealOnScroll>
        ))}
      </div>

      {selectedRequest && (
        <RequestDetailsModal
          request={selectedRequest}
          churchEmail={churchEmail}
          whatsappPhone={whatsappPhone}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </section>
  );
}
