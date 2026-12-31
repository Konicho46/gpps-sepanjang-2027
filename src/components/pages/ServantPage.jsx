import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CHURCH_INFO } from "../../data/siteData";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";
import { Card, Carousel } from "../ui/apple-cards-carousel";

function ServiceTeamCard({ category, index, categories, isClone = false }) {
  const title = category.title || category.label;
  return (
    <Card
      index={index}
      layout={!isClone}
      isClone={isClone}
      card={{
        category: category.subtitle || "Tim Pelayanan",
        title,
        src: category.teamImage || "/gpps-5.jpg",
        content: (
          <div className="grid gap-8 text-navy-950 lg:grid-cols-[1.1fr_0.9fr] dark:text-white">
            <div>
              {category.description && (
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-neutral-300">
                  {category.description}
                </p>
              )}
              {category.teamImage && (
                <img
                  src={category.teamImage}
                  alt={title}
                  className="mt-7 max-h-[520px] w-full rounded-2xl object-cover"
                />
              )}
            </div>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
              <section>
                <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900 dark:text-gold-300">
                  Yang dibutuhkan
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-4 marker:text-gold-600">
                  {(category.requirements || []).map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-neutral-300">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900 dark:text-gold-300">
                  Langkah bergabung
                </h3>
                <ol className="mt-3 list-decimal space-y-2 pl-4 marker:font-bold marker:text-slateBlue-700">
                  {(category.toDo || []).map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-neutral-300">
                      {item}
                    </li>
                  ))}
                </ol>
              </section>
              <a
                href={`mailto:${CHURCH_INFO.email}?subject=${encodeURIComponent(`Bergabung dalam ${title}`)}`}
                className="inline-flex w-fit items-center gap-1 self-end border-b border-navy-950/40 pb-1 text-sm font-bold text-navy-900 transition-colors hover:border-gold-600 hover:text-gold-700 dark:border-white/40 dark:text-white"
              >
                Hubungi kami untuk bergabung
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        ),
      }}
    />
  );
}

function ServiceTeamDetail({ category }) {
  const navigate = useNavigate();
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef(null);
  const closeRequestedRef = useRef(false);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  const closeDetail = () => {
    if (closeRequestedRef.current) return;
    closeRequestedRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate("/pelayanan");
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => navigate("/pelayanan"), 320);
  };

  if (!category) {
    return (
      <section className="min-h-[65vh] bg-[#f7f6f2] px-5 py-12 text-navy-950 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/pelayanan"
            className="group inline-flex items-center gap-2 rounded-md border border-navy-950/20 px-4 py-2.5 text-sm font-bold text-navy-800 transition-colors hover:border-navy-900 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke pelayanan
          </Link>
          <p className="mt-10 text-slate-600">Tim pelayanan tidak ditemukan.</p>
        </div>
      </section>
    );
  }

  const title = category.title || category.label;

  return (
    <section
      className={`min-h-[70vh] bg-[#f7f6f2] px-5 py-12 text-navy-950 sm:px-8 sm:py-16 ${
        isClosing
          ? "animate-service-detail-exit"
          : "animate-service-detail-enter"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        <button
          type="button"
          onClick={closeDetail}
          className="group inline-flex items-center gap-2 rounded-md border border-navy-950/20 px-4 py-2.5 text-sm font-bold text-navy-800 transition-colors hover:border-navy-900 hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Kembali ke pelayanan
        </button>

        <article className="mt-6 grid overflow-hidden rounded-xl bg-white lg:min-h-[620px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="animate-service-image-enter relative min-h-[280px] bg-[#d8d2c7] sm:min-h-[420px] lg:min-h-full">
            {category.teamImage && (
              <img
                src={category.teamImage}
                alt={title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </div>

          <div className="animate-service-content-enter flex min-w-0 flex-col justify-center p-6 sm:p-10 lg:p-12 xl:p-16">
            <TextReveal as="h1" delay={0.08} stagger={0.1} className="text-4xl font-bold leading-[1.05] tracking-tight text-navy-950 sm:text-5xl">
              {title}
            </TextReveal>
            {category.subtitle && (
              <p className="mt-4 text-lg leading-snug text-slate-700 sm:text-xl">
                {category.subtitle}
              </p>
            )}
            {category.description && (
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {category.description}
              </p>
            )}

            <div className="my-7 h-px bg-navy-950/10 sm:my-8" />

            <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
              <section>
                <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900">
                  Yang dibutuhkan
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-4 marker:text-gold-600">
                  {(category.requirements || []).map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-slate-600 sm:text-base"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-navy-900">
                  Langkah bergabung
                </h2>
                <ol className="mt-3 list-decimal space-y-2 pl-4 marker:font-bold marker:text-slateBlue-700">
                  {(category.toDo || []).map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-slate-600 sm:text-base"
                    >
                      {item}
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            <a
              href={`mailto:${CHURCH_INFO.email}?subject=${encodeURIComponent(`Bergabung dalam ${title}`)}`}
              className="mt-8 inline-flex w-fit items-center gap-1 border-b border-navy-950/40 pb-1 text-sm font-bold text-navy-900 transition-colors hover:border-gold-600 hover:text-gold-700"
            >
              Hubungi kami untuk bergabung
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export default function ServantPage() {
  const { categories = [] } = useCmsData("servant");
  const { teamId } = useParams();

  if (teamId) {
    const category = categories.find((item) => item.id === teamId);
    return <ServiceTeamDetail category={category} />;
  }

  return (
    <section className="min-h-[70vh] bg-[#f7f6f2] px-5 py-12 text-navy-950 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
  

        {categories.length > 0 ? (
          <Carousel
            infinite
            items={categories.map((category, index) => (
              <ServiceTeamCard
                key={category.id}
                category={category}
                index={index}
                categories={categories}
              />
            ))}
          />
        ) : (
          <p className="rounded-xl bg-white p-8 text-slate-600">
            Informasi tim pelayanan akan segera tersedia.
          </p>
        )}
      </div>
    </section>
  );
}
