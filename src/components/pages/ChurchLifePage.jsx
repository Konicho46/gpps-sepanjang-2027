import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";
import HomeServices from "../home/HomeServices";

export default function ChurchLifePage() {
  const { cards } = useCmsData("church-life");

  return (
    <div className="bg-[#f7f6f2] text-navy-950">
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-gold-700">
            Gereja Kita
          </span>
          <TextReveal as="h1" delay={0.08} stagger={0.1} className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-6xl">
            Kehidupan Gereja
          </TextReveal>
          <p className="text-lg font-medium leading-relaxed text-slate-600 sm:text-xl">
            Gereja bukan hanya tentang ibadah hari Minggu. Kami adalah keluarga
            dan komunitas tempat setiap generasi dapat bertumbuh dan merasa
            diterima sepanjang minggu.
          </p>
        </div>

        <div className="-mx-5 mt-12 sm:-mx-8">
          <HomeServices />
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
                <TextReveal as="h2" stagger={0.08} className="text-4xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-5xl">
                  {card.title}
                </TextReveal>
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
    </div>
  );
}
