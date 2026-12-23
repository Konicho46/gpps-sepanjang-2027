import { CalendarDays, Clock, MapPin } from "lucide-react";
import { useCmsData } from "../../context/CmsContext";
import { CHURCH_INFO } from "../../data/siteData";
import ConnectRequestSection from "../ConnectRequestSection";

const SERVICE_ACCENTS = [
  {
    glow: "bg-gold-400/10",
    border: "hover:border-gold-500/45",
    icon: "bg-gold-100 text-gold-700",
    index: "text-gold-700",
    dot: "bg-gold-700",
    stripe: "from-gold-500 to-amber-200",
  },
  {
    glow: "bg-crimson-500/10",
    border: "hover:border-crimson-500/45",
    icon: "bg-crimson-50 text-crimson-700",
    index: "text-crimson-700",
    dot: "bg-crimson-700",
    stripe: "from-crimson-600 to-rose-200",
  },
  {
    glow: "bg-slateBlue-500/15",
    border: "hover:border-slateBlue-300/45",
    icon: "bg-slateBlue-100 text-slateBlue-700",
    index: "text-slateBlue-700",
    dot: "bg-slateBlue-700",
    stripe: "from-slateBlue-600 to-sky-200",
  },
  {
    glow: "bg-emerald-500/10",
    border: "hover:border-emerald-300/40",
    icon: "bg-emerald-50 text-emerald-700",
    index: "text-emerald-700",
    dot: "bg-emerald-700",
    stripe: "from-emerald-600 to-teal-200",
  },
  {
    glow: "bg-violet-500/10",
    border: "hover:border-violet-300/40",
    icon: "bg-violet-50 text-violet-700",
    index: "text-violet-700",
    dot: "bg-violet-700",
    stripe: "from-violet-600 to-fuchsia-200",
  },
  {
    glow: "bg-sky-500/10",
    border: "hover:border-sky-300/40",
    icon: "bg-sky-50 text-sky-700",
    index: "text-sky-700",
    dot: "bg-sky-700",
    stripe: "from-sky-600 to-cyan-200",
  },
];

export default function ChurchLifePage() {
  const { cards, serviceTimes } = useCmsData("church-life");

  return (
    <div className="bg-[#f7f6f2] text-navy-950">
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-gold-700">
            Gereja Kita
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-6xl">
            Kehidupan Gereja
          </h1>
          <p className="text-lg font-medium leading-relaxed text-slate-600 sm:text-xl">
            Gereja bukan hanya tentang ibadah hari Minggu. Kami adalah keluarga
            dan komunitas tempat setiap generasi dapat bertumbuh dan merasa
            diterima sepanjang minggu.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
              Jadwal Ibadah Mingguan
            </h2>
            <p className="mt-2 text-slate-600">
              Mari beribadah bersama kami.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceTimes.map((service, index) => {
              const accent = SERVICE_ACCENTS[index % SERVICE_ACCENTS.length];

              return (
                <article
                  key={`${service.day}-${service.label}`}
                  style={{ animationDelay: `${index * 70}ms` }}
                  className={`group animate-card-stagger relative overflow-hidden rounded-3xl border border-navy-950/10 bg-gradient-to-br from-white via-white to-[#f8f6f1] p-5 shadow-[0_14px_36px_rgba(15,33,56,0.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(15,33,56,0.15)] sm:p-6 ${accent.border}`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent.stripe}`}
                  />
                  {service.image && (
                    <>
                      <img
                        src={service.image}
                        alt=""
                        loading="lazy"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-white/75" />
                    </>
                  )}
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl ${accent.glow}`}
                  />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${accent.icon}`}
                    >
                      <CalendarDays className="h-5 w-5" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] shadow-sm ${accent.index}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                      {service.day}
                    </span>
                  </div>
                  <h3 className="relative z-10 mt-5 min-h-[3.5rem] text-xl font-extrabold leading-snug text-navy-950">
                    {service.label}
                  </h3>
                  <div className="relative z-10 mt-4 space-y-3">
                    <p className="inline-flex items-center gap-2 rounded-full border border-navy-950/10 bg-[#f7f6f2] px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                      <Clock className={`h-4 w-4 ${accent.index}`} />
                      {service.time}
                    </p>
                    <a
                      href={CHURCH_INFO.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-2 text-xs font-semibold leading-snug text-slate-600 transition-colors hover:text-navy-950"
                    >
                      <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${accent.index}`} />
                      <span>{service.location || CHURCH_INFO.address}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 pb-20 sm:space-y-12 sm:px-8 sm:pb-28">
        {cards.map((card, index) => (
          <article
            key={card.id}
            className="sticky grid min-h-[420px] grid-cols-1 overflow-hidden rounded-[28px] border border-navy-950/10 bg-[#f4f1eb] text-navy-950 shadow-[0_24px_60px_rgba(15,33,56,0.16)] sm:min-h-[480px] sm:rounded-[36px] lg:grid-cols-12"
            style={{ top: `${48 + index * 26}px`, zIndex: index + 1 }}
          >
            <div className="flex flex-col justify-center gap-6 p-7 sm:p-11 lg:col-span-6">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-navy-950/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-800">
                  {card.tag}
                </span>
                <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-5xl">
                  {card.title}
                </h2>
              </div>
              <p className="text-base leading-relaxed text-navy-900/80 sm:text-xl">
                {card.description}
              </p>
            </div>

            <div className="flex p-4 sm:p-5 lg:col-span-6">
              <div
                className={`relative flex min-h-[240px] w-full flex-col justify-end overflow-hidden rounded-[22px] bg-gradient-to-br ${card.accent} p-6 text-white sm:rounded-[28px] sm:p-8`}
              >
                {card.image && (
                  <img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-50" />
                <div className="relative z-10 space-y-1">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
                    GPPS Sepanjang
                  </p>
                  <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {card.title}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <ConnectRequestSection />
    </div>
  );
}
