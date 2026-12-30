import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CHURCH_INFO } from "../../data/siteData";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";

export default function HistoryPage() {
  const sliderRef = useRef(null);
  const { currentPastor, archives, timeline } = useCmsData("history");

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const distance = sliderRef.current.clientWidth * 0.72;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-20 bg-[#f7f6f2] py-14 text-slate-800 sm:py-20">
      {/* Intro & Current Senior Pastor Card */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
            Sejarah
          </span>
          <TextReveal as="h2" delay={0.08} stagger={0.1} className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-950">
            Perjalanan Iman & Visi 2027
          </TextReveal>
          <p className="text-base text-slate-600 leading-relaxed">
            Telusuri kesetiaan Tuhan dalam perjalanan{" "}
            {CHURCH_INFO.fullName}, dari persekutuan doa pertama hingga
            memasuki masa pertumbuhan yang baru pada tahun 2027.
          </p>
        </div>

        {/* Current Senior Pastor Spotlight */}
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-950/10 bg-white shadow-xl md:grid-cols-12">
          {/* Current pastor portrait */}
          <div className="md:col-span-5 relative min-h-[320px] sm:min-h-[380px] overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${currentPastor.bg}`} />
            <img
              src={currentPastor.image}
              alt={`${currentPastor.name} sedang menyampaikan firman`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
            />
            {/* Bottom-only subtle gradient */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-200">
                {currentPastor.period}
              </p>
              <p className="text-2xl font-extrabold text-white leading-tight">
                {currentPastor.name}
              </p>
            </div>
          </div>

          {/* Pastoral Message */}
          <div className="md:col-span-7 p-7 sm:p-11 flex flex-col justify-center space-y-5">
            <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slateBlue-100 text-slateBlue-800 border border-slateBlue-300">
              {currentPastor.role}
            </span>
            <TextReveal as="h3" stagger={0.08} className="text-2xl sm:text-3xl font-extrabold text-navy-950 leading-tight">
              {currentPastor.name}
            </TextReveal>
            <p className="text-base text-slate-600 leading-relaxed">
              {currentPastor.message}
            </p>
            <div className="pt-4 border-t border-navy-950/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-navy-950/15 bg-white shrink-0">
                <img
                  src="/gpps-logo.jpg"
                  alt="Logo GPPS Sepanjang"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-navy-900">“Firman-Mu itu pelita bagi kakiku.”</p>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-700">
                  Mazmur 119:105
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chronological Archive Image Slider (Hover-Only Slide-Up Text, NOT clickable) */}
      <section className="space-y-6">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
              Arsip Gereja
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-950">
              Pelayanan dari Masa ke Masa
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollSlider("left")}
              aria-label="Geser arsip gereja ke kiri"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#efede6] border border-navy-950/15 text-navy-900 flex items-center justify-center transition cursor-pointer active:scale-90"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("right")}
              aria-label="Geser arsip gereja ke kanan"
              className="w-10 h-10 rounded-full bg-white hover:bg-[#efede6] border border-navy-950/15 text-navy-900 flex items-center justify-center transition cursor-pointer active:scale-90"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="max-w-[1440px] mx-auto px-5 sm:px-8 flex gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
        >
          {archives.map((item) => (
            /* Pure div — NOT clickable; text slides up from bottom on hover only */
            <div
              key={item.id}
              className="group relative shrink-0 w-[290px] sm:w-[360px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 snap-start select-none cursor-default shadow-xl"
            >
              {/* Photo Background (replace div gradient with <img> when ready) */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.bg} transition-transform duration-700 ease-out group-hover:scale-105`}
              />
              {item.image && (
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}
              <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-40" />

              {/* Subtle bottom-only gradient (no full black overlay!) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Text Slides Up Inside Photo on Hover */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 sm:p-7 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] space-y-1.5">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-gold-200">
                  {item.era}
                </span>
                <TextReveal as="h3" stagger={0.08} className="text-2xl font-extrabold text-white leading-tight">
                  {item.title}
                </TextReveal>
                <p className="text-sm font-medium text-slate-100/90 leading-snug">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {timeline.map((item, idx) => (
            <div
              key={item.year}
              className="rounded-2xl bg-white hover:bg-white border border-navy-950/10 p-6 sm:p-7 shadow-sm transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slateBlue-100 text-slateBlue-800 border border-slateBlue-300">
                  {item.year}
                </span>
                <span className="text-sm font-bold text-navy-950/35">0{idx + 1}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-navy-950">{item.title}</h3>
              <p className="text-base text-slate-600 leading-snug">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
