import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useCmsData } from "../../context/CmsContext";

gsap.registerPlugin(Flip);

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

  const [orderedRequests, setOrderedRequests] = useState(requests);
  const containerRef = useRef(null);
  const flipStateRef = useRef(null);
  const directionRef = useRef(true); // true = forward, false = backward
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 639px)").matches
  );

  useEffect(() => {
    setOrderedRequests(requests);
  }, [requests]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const visibleCount = Math.min(isMobile ? 1 : 3, orderedRequests.length);

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const distance = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(distance) < 50) return;
    rotate(distance < 0);
  };

  const rotate = (forward) => {
    if (isAnimatingRef.current || orderedRequests.length <= 1) return;
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    directionRef.current = forward;

    if (!reduceMotion) {
      isAnimatingRef.current = true;
      const cards = gsap.utils.toArray(
        container.querySelectorAll("[data-caterpillar-card]")
      );
      flipStateRef.current = Flip.getState(cards);
    }

    setOrderedRequests((prev) => {
      if (prev.length <= 1) return prev;
      if (forward) {
        return [...prev.slice(1), prev[0]];
      }
      return [prev[prev.length - 1], ...prev.slice(0, -1)];
    });
  };

  // Run GSAP Flip caterpillar animation right after DOM reorder
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    const container = containerRef.current;
    if (!state || !container) return;

    flipStateRef.current = null;
    const forward = directionRef.current;
    const cards = gsap.utils.toArray(
      container.querySelectorAll("[data-caterpillar-card]")
    );

    Flip.from(state, {
      targets: cards,
      fade: true,
      duration: 0.55,
      ease: "power2.inOut",
      absoluteOnLeave: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            ease: "back.out(1.2)",
            transformOrigin: forward ? "bottom right" : "bottom left",
          }
        ),
      onLeave: (els) =>
        gsap.to(els, {
          opacity: 0,
          scale: 0,
          duration: 0.45,
          ease: "power2.in",
          transformOrigin: forward ? "bottom left" : "bottom right",
        }),
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });
  }, [orderedRequests]);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-4 text-navy-950 sm:px-8 sm:pb-28">
      <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <header className="max-w-3xl">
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

        {orderedRequests.length > 1 && (
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => rotate(false)}
              aria-label="Langkah sebelumnya"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 shadow-[0_8px_24px_rgba(15,33,56,0.1)] transition hover:-translate-x-0.5 hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => rotate(true)}
              aria-label="Langkah berikutnya"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 shadow-[0_8px_24px_rgba(15,33,56,0.1)] transition hover:translate-x-0.5 hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* Flip Caterpillar Track */}
      <div
        ref={containerRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex gap-3 sm:gap-4"
      >
        {orderedRequests.map((request, index) => {
          const isVisible = index < visibleCount;
          return (
            <button
              key={request.id}
              data-caterpillar-card
              data-flip-id={request.id}
              type="button"
              onClick={() => setSelectedRequest(request)}
              aria-label={`Lihat detail: ${request.title}`}
              style={{ display: isVisible ? "block" : "none" }}
              className="group relative flex-1 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4"
            >
              <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#e7e3da] sm:aspect-[4/3]">
                {request.image && (
                  <img
                    src={request.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                )}
                <span className="connect-request-card-overlay absolute inset-0 flex items-end justify-between gap-3 rounded-xl p-5 text-left text-lg font-bold text-white sm:p-6 sm:text-xl">
                  <span>{request.title}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </span>
            </button>
          );
        })}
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
