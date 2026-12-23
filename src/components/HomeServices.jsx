import { useCmsData } from "../context/CmsContext";
import { CHURCH_INFO } from "../data/siteData";
import { Clock, MapPin } from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const CARD_STYLES = [
  {
    background: "from-[#213a5c] to-[#112238]",
    border: "border-white/15",
    rotation: "lg:-rotate-3",
  },
  {
    background: "from-[#8f2e35] to-[#682026]",
    border: "border-crimson-500/40",
    rotation: "lg:-rotate-6",
  },
  {
    background: "from-[#c48a2a] to-[#8f5d1a]",
    border: "border-gold-300/40",
    rotation: "lg:-rotate-2",
  },
  {
    background: "from-[#3c5f85] to-[#26415e]",
    border: "border-slateBlue-300/40",
    rotation: "lg:rotate-0",
  },
  {
    background: "from-[#1d3966] to-[#112340]",
    border: "border-slateBlue-300/30",
    rotation: "lg:rotate-3",
  },
  {
    background: "from-[#2b425b] to-[#162638]",
    border: "border-white/20",
    rotation: "lg:-rotate-2",
  },
];

export default function HomeServices() {
  const { serviceTimes } = useCmsData("church-life");

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2] pb-16 pt-20 sm:pb-20 sm:pt-24">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="-mx-5 grid grid-cols-2 gap-3 px-5 pb-8 pt-5 sm:grid-cols-3 lg:mx-0 lg:flex lg:snap-none lg:items-center lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0">
          {serviceTimes.map((service, index) => {
            const style = CARD_STYLES[index % CARD_STYLES.length];

            return (
              <RevealOnScroll
                key={`${service.day}-${service.label}`}
                delay={index * 55}
                className={`w-full lg:w-[175px] lg:shrink-0 xl:w-[215px] ${
                  index > 0 ? "lg:-ml-7" : ""
                }`}
                style={{ zIndex: index + 1 }}
              >
                <article
                  className={`relative flex h-[220px] w-full flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br p-5 shadow-[0_20px_45px_rgba(0,0,0,0.4)] transition duration-300 hover:z-20 hover:rotate-0 hover:-translate-y-2 sm:h-[235px] sm:p-6 lg:h-[215px] lg:p-4 xl:h-[235px] xl:p-6 ${style.background} ${style.border} ${style.rotation}`}
                >
                  {service.image && (
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-black/35 via-black/20 to-black/55" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/25" />
                  <div className="relative z-10 space-y-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
                      {service.day}
                    </p>
                    <h3 className="text-xl font-black leading-tight text-white sm:text-[22px] lg:text-[18px] xl:text-[22px]">
                      {service.label}
                    </h3>
                  </div>
                  <p className="relative z-10 flex items-center gap-2 text-sm font-bold tracking-wide text-white">
                    <Clock className="h-4 w-4 shrink-0" />
                    {service.time}
                  </p>
                  <a
                    href={CHURCH_INFO.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 flex items-start gap-1.5 text-[11px] font-medium leading-snug text-white/75 transition-colors hover:text-white"
                  >
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{service.location || CHURCH_INFO.address}</span>
                  </a>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll
          delay={100}
          className="relative z-10 mt-10 space-y-3 px-5 text-center sm:mt-14 sm:px-0"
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
