import { useEffect, useState } from "react";
import TextReveal from "./TextReveal";

export default function PageBanner({
  title,
  subtitle,
  mediaType,
  mediaSrc,
}) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Giant title slides smoothly DOWN behind the clipped bottom edge of the banner on scroll
  const translateY = Math.min(180, scrollY * 0.55);
  const titleOpacity = Math.max(0.15, 1 - scrollY / 420);

  return (
    <section className="relative z-0 px-0">
      <div className="relative w-full rounded-b-[32px] sm:rounded-b-[48px] overflow-hidden min-h-[42vh] sm:min-h-[52vh] flex flex-col justify-end bg-gradient-to-br from-navy-950 via-[#17304f] to-slateBlue-800 border-b border-white/10 shadow-[0_10px_22px_-16px_rgba(0,0,0,0.5)]">
        {mediaSrc && mediaType === "image" && (
          <img
            src={mediaSrc}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {mediaSrc && mediaType === "video" && (
          <video
            src={mediaSrc}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Background ambient glow & sunbeam motif */}
        <div className="pointer-events-none absolute inset-0 z-[1] hero-sunbeams opacity-35" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#091525]/90 via-[#091525]/40 to-[#091525]/45" />

        {/* Huge Centered Display Title that hides downward on scroll */}
        <div
          className="relative z-20 max-w-full px-4 pb-8 pt-32 text-center will-change-transform sm:px-5 sm:pb-10 sm:pt-36"
          style={{
            transform: `translateY(${translateY}px)`,
            opacity: titleOpacity,
          }}
        >
          {subtitle && (
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-gold-300 mb-1">
              {subtitle}
            </p>
          )}
          <TextReveal
            as="h1"
            delay={0.12}
            stagger={0.11}
            duration={0.82}
            className="max-w-full break-words text-[clamp(2.5rem,10vw,4rem)] font-black uppercase leading-[0.9] tracking-tight text-white drop-shadow-xl sm:text-8xl sm:leading-[0.82] lg:text-[128px]"
          >
            {title}
          </TextReveal>
        </div>
      </div>
    </section>
  );
}
