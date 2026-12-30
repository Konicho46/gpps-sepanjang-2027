import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useCmsData } from "../../context/CmsContext";
import { CHURCH_INFO } from "../../data/siteData";
import { ArrowLeft, ArrowRight, Clock, MapPin } from "lucide-react";
import RevealOnScroll from "../common/RevealOnScroll";

gsap.registerPlugin(Draggable);

const CARD_STYLES = [
  {
    background: "from-[#213a5c] to-[#112238]",
    border: "border-white/15",
  },
  {
    background: "from-[#8f2e35] to-[#682026]",
    border: "border-crimson-500/40",
  },
  {
    background: "from-[#c48a2a] to-[#8f5d1a]",
    border: "border-gold-300/40",
  },
  {
    background: "from-[#3c5f85] to-[#26415e]",
    border: "border-slateBlue-300/40",
  },
  {
    background: "from-[#1d3966] to-[#112340]",
    border: "border-slateBlue-300/30",
  },
  {
    background: "from-[#2b425b] to-[#162638]",
    border: "border-white/20",
  },
];

const SPACING = 0.1; // stagger spacing between cards in the seamless loop
const AUTO_ADVANCE_MS = 4200;

/**
 * Adapted directly from GreenSock's "Infinite Card Slider" (RwKwLWK).
 * Builds a seamless looping timeline with extra padding animations on each end
 * so scrubbing/wrapping never jumps or drops cards.
 */
function buildSeamlessLoop(items, spacing, animateFunc) {
  const overlap = Math.ceil(1 / spacing);
  const startTime = items.length * spacing + 0.5;
  const loopTime = (items.length + overlap) * spacing + 1;
  const rawSequence = gsap.timeline({ paused: true });
  const seamlessLoop = gsap.timeline({
    paused: true,
    repeat: -1,
    onRepeat() {
      // Workaround for rare GSAP edge case when hitting exact end of timeline
      if (this._time === this._dur) {
        this._tTime += this._dur - 0.01;
      }
    },
  });

  const total = items.length + overlap * 2;
  for (let i = 0; i < total; i += 1) {
    const index = i % items.length;
    const time = i * spacing;
    rawSequence.add(animateFunc(items[index]), time);
    if (i <= items.length) {
      seamlessLoop.add(`label${i}`, time);
    }
  }

  rawSequence.time(startTime);
  seamlessLoop
    .to(rawSequence, {
      time: loopTime,
      duration: loopTime - startTime,
      ease: "none",
    })
    .fromTo(
      rawSequence,
      { time: overlap * spacing + 1 },
      {
        time: startTime,
        duration: startTime - (overlap * spacing + 1),
        immediateRender: false,
        ease: "none",
      }
    );

  return seamlessLoop;
}

export default function HomeServices() {
  const { serviceTimes } = useCmsData("church-life");
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const proxyRef = useRef(null);
  const controlsRef = useRef(null);
  const touchStartXRef = useRef(null);

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const distance = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(distance) < 50) return;
    if (distance < 0) {
      controlsRef.current?.next();
    } else {
      controlsRef.current?.prev();
    }
  };

  // Repeat cards so there are always enough DOM nodes for the overlap window
  // (1 / SPACING = 10), preventing a card from animating twice simultaneously.
  const displayCards = useMemo(() => {
    if (!serviceTimes.length) return [];
    const minCards = 14;
    const repeatCount = Math.max(2, Math.ceil(minCards / serviceTimes.length));
    const list = [];
    for (let r = 0; r < repeatCount; r += 1) {
      serviceTimes.forEach((service, idx) => {
        list.push({
          ...service,
          _styleIndex: idx,
          _key: `${r}-${idx}-${service.day}-${service.label}`,
        });
      });
    }
    return list;
  }, [serviceTimes]);

  useEffect(() => {
    if (!displayCards.length || !trackRef.current || !proxyRef.current) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let draggable;
    let autoTimer = null;
    let isInteracting = false;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(
        trackRef.current.querySelectorAll("[data-service-card]")
      );
      if (!cards.length) return;

      gsap.set(cards, { xPercent: 400, opacity: 0, scale: 0 });

      const snapTime = gsap.utils.snap(SPACING);

      const animateFunc = (element) => {
        const tl = gsap.timeline();
        tl.fromTo(
          element,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            zIndex: 100,
            duration: 0.5,
            yoyo: true,
            repeat: 1,
            ease: "power1.in",
            immediateRender: false,
          }
        ).fromTo(
          element,
          { xPercent: 400 },
          { xPercent: -400, duration: 1, ease: "none", immediateRender: false },
          0
        );
        return tl;
      };

      const seamlessLoop = buildSeamlessLoop(cards, SPACING, animateFunc);
      const wrapTime = gsap.utils.wrap(0, seamlessLoop.duration());
      const playhead = { offset: 0 };

      const scrub = gsap.to(playhead, {
        offset: 0,
        onUpdate() {
          seamlessLoop.time(wrapTime(playhead.offset));
        },
        duration: reduceMotion ? 0 : 0.5,
        ease: "power3",
        paused: true,
      });

      const scrollToOffset = (offset) => {
        scrub.vars.offset = snapTime(offset);
        scrub.invalidate().restart();
      };

      // Position the initial center card immediately on mount
      const initialOffset = 0;
      playhead.offset = initialOffset;
      scrub.vars.offset = initialOffset;
      seamlessLoop.time(wrapTime(initialOffset));

      const startAuto = () => {
        if (reduceMotion) return;
        stopAuto();
        autoTimer = window.setInterval(() => {
          if (!isInteracting) {
            scrollToOffset(scrub.vars.offset + SPACING);
          }
        }, AUTO_ADVANCE_MS);
      };

      const stopAuto = () => {
        if (autoTimer) {
          window.clearInterval(autoTimer);
          autoTimer = null;
        }
      };

      controlsRef.current = {
        next: () => {
          scrollToOffset(scrub.vars.offset + SPACING);
          startAuto();
        },
        prev: () => {
          scrollToOffset(scrub.vars.offset - SPACING);
          startAuto();
        },
        pause: () => {
          isInteracting = true;
        },
        resume: () => {
          isInteracting = false;
        },
      };

      draggable = Draggable.create(proxyRef.current, {
        type: "x",
        trigger: trackRef.current,
        allowNativeTouchScrolling: true,
        onPress() {
          isInteracting = true;
          this.startOffset = scrub.vars.offset;
          trackRef.current?.classList.add("is-dragging");
        },
        onDrag() {
          scrub.vars.offset = this.startOffset + (this.startX - this.x) * 0.0012;
          scrub.invalidate().restart();
        },
        onDragEnd() {
          trackRef.current?.classList.remove("is-dragging");
          scrollToOffset(scrub.vars.offset);
          isInteracting = false;
          startAuto();
        },
        onRelease() {
          trackRef.current?.classList.remove("is-dragging");
          isInteracting = false;
        },
      })[0];

      startAuto();
    }, sectionRef);

    return () => {
      if (autoTimer) window.clearInterval(autoTimer);
      draggable?.kill();
      controlsRef.current = null;
      ctx.revert();
    };
  }, [displayCards]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#f7f6f2] pb-16 pt-20 sm:pb-20 sm:pt-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div
          ref={trackRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => controlsRef.current?.pause()}
          onMouseLeave={() => controlsRef.current?.resume()}
          className="service-portrait-slider relative mx-auto h-[370px] w-full cursor-grab touch-pan-y select-none sm:h-[420px] lg:h-[450px]"
        >
          <div className="service-portrait-stage absolute left-1/2 top-1/2 h-[284px] w-[160px] -translate-x-1/2 -translate-y-1/2 sm:h-[338px] sm:w-[190px] lg:h-[382px] lg:w-[215px]">
            {displayCards.map((service) => {
              const style = CARD_STYLES[service._styleIndex % CARD_STYLES.length];

              return (
                <article
                  key={service._key}
                  data-service-card
                  className={`service-portrait-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br p-4 shadow-[0_22px_50px_rgba(10,24,43,0.3)] sm:p-5 lg:p-6 ${style.background} ${style.border}`}
                >
                  {service.image && (
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/25 via-black/15 to-black/65" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/25" />

                  <div className="relative z-10 space-y-2.5 text-left">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
                      {service.day}
                    </p>
                    <h3 className="text-lg font-black leading-[1.06] text-white sm:text-[22px] lg:text-[25px]">
                      {service.label}
                    </h3>
                  </div>

                  <div className="relative z-10 space-y-2.5 text-left">
                    <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-white sm:text-sm">
                      <Clock className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                      {service.time}
                    </p>
                    <a
                      href={CHURCH_INFO.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-1.5 text-[11px] font-medium leading-snug text-white/75 transition-colors hover:text-white"
                    >
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{service.location || CHURCH_INFO.address}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <div ref={proxyRef} className="drag-proxy" aria-hidden="true" />
        </div>

        <div className="relative z-20 mt-4 hidden items-center justify-center gap-3 sm:flex sm:mt-6">
          <button
            type="button"
            onClick={() => controlsRef.current?.prev()}
            aria-label="Ibadah sebelumnya"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 shadow-[0_8px_24px_rgba(15,33,56,0.12)] transition hover:-translate-x-0.5 hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => controlsRef.current?.next()}
            aria-label="Ibadah berikutnya"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-950/15 bg-white text-navy-950 shadow-[0_8px_24px_rgba(15,33,56,0.12)] transition hover:translate-x-0.5 hover:bg-[#efede6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <RevealOnScroll
          delay={100}
          className="relative z-10 mt-10 space-y-3 px-5 text-center sm:mt-12 sm:px-0"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">
            Jadwal Ibadah Mingguan
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">
            Mari beribadah bersama sebagai keluarga gereja.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
