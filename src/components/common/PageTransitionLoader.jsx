import { PAGE_VERSES } from "../../data/siteData";

/**
 * phase: "idle" | "entering" | "exiting"
 * - entering: smoothly fades in over current page
 * - exiting: smoothly slides UP (-translate-y-full) revealing new page underneath
 */
export default function PageTransitionLoader({
  phase,
  targetPage,
  transitionId,
  progressComplete,
  onProgressAnimationComplete,
}) {
  const content = PAGE_VERSES[targetPage] || PAGE_VERSES.home;
  const isIdle = phase === "idle";
  const isExiting = phase === "exiting";

  return (
    <div
      aria-hidden={isIdle}
      className={`fixed inset-0 z-[100] bg-[#091525] flex flex-col items-center justify-center px-6 text-center transition-all ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isIdle
          ? "opacity-0 pointer-events-none translate-y-0 duration-0"
          : isExiting
          ? "opacity-100 -translate-y-full duration-[350ms] pointer-events-none"
          : "opacity-100 translate-y-0 duration-300 pointer-events-auto"
      }`}
    >
      {/* Decorative Golden Glow */}
      <div className="pointer-events-none absolute w-[460px] h-[460px] rounded-full bg-gold-400/10 blur-3xl" />

      <div className="relative z-10 max-w-xl space-y-6">
        {/* Image Frame */}
        <div className="w-24 h-24 mx-auto rounded-3xl overflow-hidden border-2 border-gold-300/40 bg-white shadow-2xl shadow-gold-400/10">
          <img
            src="/gpps-logo.jpg"
            alt="GPPS Sepanjang"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Golden Bible Verse */}
        <div className="space-y-2.5">
          <p className="text-2xl sm:text-4xl font-bold text-white leading-tight tracking-tight">
            “{content.verse}”
          </p>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-gold-300">
            {content.ref}
          </p>
        </div>

        {/* Simple Golden Progress Bar */}
        <div className="w-48 h-1 mx-auto rounded-full bg-white/10 overflow-hidden">
          <div
            key={transitionId}
            onAnimationEnd={(event) => {
              if (event.animationName === "loader-bar") {
                onProgressAnimationComplete();
              }
            }}
            className={`h-full bg-gradient-to-r from-slateBlue-400 via-gold-400 to-gold-200 transition-[width] duration-200 ease-out ${
              isIdle || progressComplete
                ? "w-full"
                : "w-0 animate-loader-bar"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
