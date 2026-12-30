import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CHURCH_INFO } from "../../data/siteData";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";

function ServiceTeamCard({ category, index, categories }) {
  const title = category.title || category.label;

  return (
    <Link
      to={`/servant/${category.id}`}
      aria-label={`Lihat detail ${title}`}
      style={{ animationDelay: `${index * 80}ms` }}
      className={`group animate-service-card-enter relative block aspect-[4/5] overflow-hidden rounded-xl bg-[#d8d2c7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4 lg:col-span-2 ${
        categories.length === 5 && index === 3
          ? "lg:col-start-2"
          : categories.length === 5 && index === 4
            ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-2 lg:col-start-4 lg:mx-0 lg:w-full"
            : ""
      }`}
    >
      {category.teamImage && (
        <img
          src={category.teamImage}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-90" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
        <div>
          <TextReveal as="h2" stagger={0.08} className="text-2xl font-bold leading-tight sm:text-3xl">
            {title}
          </TextReveal>
        </div>
        <ArrowUpRight className="mb-1 h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
    </Link>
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
      navigate("/servant");
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => navigate("/servant"), 320);
  };

  if (!category) {
    return (
      <section className="min-h-[65vh] bg-[#f7f6f2] px-5 py-12 text-navy-950 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/servant"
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
        <header className="mb-8 max-w-2xl sm:mb-10">
          <TextReveal as="h1" delay={0.08} stagger={0.1} className="text-4xl font-bold leading-tight tracking-tight text-navy-950 sm:text-5xl">
            Tim pelayanan
          </TextReveal>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Kenali tim pelayanan GPPS Sepanjang.
          </p>
        </header>

        {categories.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-6">
            {categories.map((category, index) => (
              <ServiceTeamCard
                key={category.id}
                category={category}
                index={index}
                categories={categories}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-white p-8 text-slate-600">
            Informasi tim pelayanan akan segera tersedia.
          </p>
        )}
      </div>
    </section>
  );
}
