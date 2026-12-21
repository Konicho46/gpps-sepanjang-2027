import { CHURCH_INFO } from "../../data/siteData";
import { CHURCH_LIFE_CARDS } from "../../data/churchLifeData";
import { Calendar, ArrowRight } from "lucide-react";

export default function ChurchLifePage({ onNavigate }) {
  return (
    <div className="bg-[#eae3d6] text-navy-950">
      {/* Intro Section (Screenshot 1) */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16 text-center space-y-5">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-navy-950">
          Church life
        </h2>
        <p className="text-lg sm:text-2xl font-medium text-navy-900/80 leading-snug">
          Gereja bukan hanya soal ibadah hari Minggu. Kami adalah keluarga dan komunitas
          tempat setiap generasi menemukan rumah — di hari Minggu maupun sepanjang minggu.
        </p>

        {/* Compact Sunday Service Times Row */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          {CHURCH_INFO.serviceTimes.map((s) => (
            <div
              key={s.label}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-navy-950/10 text-sm font-bold text-navy-900 shadow-sm"
            >
              <Calendar className="w-4 h-4 text-slateBlue-600" />
              <span>
                {s.label}: {s.time}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Stacking Document Cards (Screenshots 2 & 3) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-28 space-y-8 sm:space-y-12">
        {CHURCH_LIFE_CARDS.map((card, index) => (
          <article
            key={card.id}
            className="sticky rounded-[28px] sm:rounded-[36px] bg-[#f4f1eb] border border-navy-950/10 shadow-[0_24px_60px_rgba(15,33,56,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[420px] sm:min-h-[480px]"
            style={{
              top: `${48 + index * 26}px`,
              zIndex: index + 1,
            }}
          >
            {/* Left Content Column */}
            <div className="lg:col-span-6 p-7 sm:p-11 flex flex-col justify-between gap-8">
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-navy-950/5 text-navy-800 text-xs font-bold uppercase tracking-wider">
                  {card.tag}
                </span>
                <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy-950 leading-none">
                  {card.title}
                </h3>
              </div>

              <div className="space-y-5">
                <p className="text-base sm:text-xl font-medium text-navy-900/80 leading-snug">
                  {card.description}
                </p>
                <p className="text-sm font-bold uppercase tracking-wider text-slateBlue-700">
                  {card.schedule}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate("servant")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy-950 hover:bg-slateBlue-700 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.12em] transition cursor-pointer active:scale-95"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`mailto:${CHURCH_INFO.email}`}
                    className="px-6 py-3 rounded-full border border-navy-950/30 hover:bg-navy-950 hover:text-white text-navy-950 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] transition"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>

            {/* Right Visual Frame Column (ready for real ministry photos!) */}
            <div className="lg:col-span-6 p-4 sm:p-5 flex">
              <div
                className={`relative w-full min-h-[240px] rounded-[22px] sm:rounded-[28px] bg-gradient-to-br ${card.accent} overflow-hidden flex flex-col justify-end p-6 sm:p-8 text-white shadow-inner`}
              >
                <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-60" />
                <div className="relative z-10 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
                    GPPS Sepanjang
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {card.title}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
