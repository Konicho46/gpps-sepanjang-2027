import { useEffect, useState } from "react";
import { User, Mail, CheckCircle2, ListChecks } from "lucide-react";
import { CHURCH_INFO } from "../../data/siteData";
import { useCmsData } from "../../context/CmsContext";

export default function ServantPage() {
  const { categories, guides } = useCmsData("servant");
  const [activeTab, setActiveTab] = useState("pastor");
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [focusedCardId, setFocusedCardId] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const sidebarItems = [
    ...categories.map((category) => ({
      id: category.id,
      label: category.label,
    })),
    { id: "join", label: "Bagaimana Cara Bergabung?" },
  ];
  const currentCategory = categories.find((category) => category.id === activeTab);

  useEffect(() => {
    if (
      activeTab !== "join" &&
      !categories.some((category) => category.id === activeTab)
    ) {
      setActiveTab(categories[0]?.id || "join");
    }
  }, [activeTab, categories]);

  const handleSelectTab = (id) => {
    if (id === activeTab) return;
    setActiveTab(id);
    setExpandedCardId(null);
    setFocusedCardId(null);
    setHoveredCardId(null);
  };

  return (
    <section className="min-h-[70vh] bg-[#f7f6f2] py-12 text-navy-950 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Responsive category navigation */}
        <aside className="-mx-5 sticky top-0 z-30 border-b border-navy-950/10 bg-[#f7f6f2]/95 px-5 py-2 backdrop-blur sm:-mx-8 sm:px-8 lg:col-span-3 lg:top-8 lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
          <nav
            aria-label="Kategori pelayanan"
            className="flex gap-2 overflow-x-auto pb-2 no-scrollbar lg:flex-col lg:gap-0 lg:border-l lg:border-navy-950/20 lg:pl-5 lg:pb-0"
          >
            {sidebarItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`relative whitespace-nowrap text-left py-2 px-4 lg:px-0 rounded-full lg:rounded-none text-base sm:text-xl font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "text-navy-950 bg-navy-950/10 lg:bg-transparent lg:translate-x-1"
                      : "text-slate-500 hover:text-navy-950"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* RIGHT PANEL — Smooth fade + rise + staggered card animation on category switch */}
        <div
          key={activeTab}
          className="lg:col-span-9 min-w-0 space-y-8 animate-panel-enter"
        >
          {activeTab === "join" ? (
            <div className="space-y-6 rounded-3xl border border-navy-950/10 bg-white p-7 shadow-[0_12px_35px_rgba(15,33,56,0.07)] sm:p-12">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy-950">
                  Bagaimana Cara Bergabung?
                </h2>
                <p className="text-lg sm:text-xl text-slate-600 leading-snug">
                  Kami percaya Tuhan memperlengkapi setiap orang dengan karunia
                  untuk melayani. Temukan kesempatan bergabung dengan tim pujian,
                  multimedia, tamborin, pemusik, dan tim penyambut.
                </p>
              </div>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                Berikut beberapa langkah awal yang dapat dilakukan. Silakan
                konfirmasi proses selanjutnya kepada koordinator pelayanan terkait.
              </p>

              <div className="grid gap-5">
                {guides.map((team, index) => (
                  <article
                    key={team.id}
                    style={{ animationDelay: `${index * 70}ms` }}
                    className="animate-card-stagger rounded-2xl border border-navy-950/10 bg-[#f7f6f2] p-6 sm:p-8"
                  >
                    <h3 className="text-2xl font-extrabold text-navy-950 sm:text-3xl">
                      {team.name}
                    </h3>
                    <div className="mt-6 grid gap-6">
                      <div>
                        <h4 className="flex items-center gap-2 text-base font-bold uppercase tracking-wider text-gold-700 sm:text-lg">
                          <CheckCircle2 className="h-5 w-5 shrink-0" />
                          Persyaratan
                        </h4>
                        <ul className="mt-3 space-y-3 text-base leading-relaxed text-slate-700 sm:text-lg">
                          {team.requirements.map((requirement) => (
                            <li key={requirement} className="flex gap-2">
                              <span className="text-gold-700">•</span>
                              <span>{requirement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="flex items-center gap-2 text-base font-bold uppercase tracking-wider text-slateBlue-700 sm:text-lg">
                          <ListChecks className="h-5 w-5 shrink-0" />
                          Langkah yang Perlu Dilakukan
                        </h4>
                        <ol className="mt-3 space-y-3 text-base leading-relaxed text-slate-700 sm:text-lg">
                          {team.toDo.map((task, taskIndex) => (
                            <li key={task} className="flex gap-2">
                              <span className="font-bold text-slateBlue-700">
                                {taskIndex + 1}.
                              </span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <a
                href={`mailto:${CHURCH_INFO.email}?subject=${encodeURIComponent("Bergabung dalam pelayanan GPPS Sepanjang")}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#e8e2d5] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-navy-950 transition hover:bg-[#ded6c6] sm:text-base"
              >
                <Mail className="h-4 w-4" />
                <span>Hubungi Koordinator Pelayanan</span>
              </a>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-navy-950 leading-none">
                  {currentCategory?.title}
                </h2>
                <p className="text-base sm:text-xl text-slate-600">
                  {currentCategory?.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {currentCategory?.members.map((member, index) => {
                    const roles = member.role
                      .split(",")
                      .map((role) => role.trim())
                      .filter(Boolean);
                    const cardId = `${activeTab}-${member.name}-${index}`;
                    const isExpanded = expandedCardId === cardId;
                    const isFocused = focusedCardId === cardId;
                    const isHovered = hoveredCardId === cardId;
                    const isDetailsOpen = isExpanded || isFocused || isHovered;

                    return (
                      <button
                        key={cardId}
                        type="button"
                        aria-expanded={isDetailsOpen}
                        aria-label={`${member.name}. Peran: ${roles.join(", ")}`}
                        onFocus={(event) => {
                          if (event.currentTarget.matches(":focus-visible")) {
                            setFocusedCardId(cardId);
                          }
                        }}
                        onBlur={() =>
                          setFocusedCardId((current) =>
                            current === cardId ? null : current
                          )
                        }
                        onMouseEnter={() => setHoveredCardId(cardId)}
                        onMouseLeave={() =>
                          setHoveredCardId((current) =>
                            current === cardId ? null : current
                          )
                        }
                        onClick={() =>
                          setExpandedCardId(isExpanded ? null : cardId)
                        }
                        style={{ animationDelay: `${index * 65}ms` }}
                        className="group animate-card-stagger relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-white/10 shadow-xl select-none text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f6f2]"
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${member.bg} flex items-center justify-center`}
                        >
                          {member.image ? (
                            <img
                              src={member.image}
                              alt=""
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-24 h-24 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/45 mb-12">
                              <User className="w-12 h-12" />
                            </div>
                          )}
                        </div>

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                        <div
                          className={`absolute inset-x-0 bottom-0 z-10 space-y-2 p-5 transition-opacity duration-200 sm:p-6 ${
                            isDetailsOpen ? "opacity-0" : "opacity-100"
                          }`}
                        >
                          <h3 className="text-2xl sm:text-[27px] font-extrabold text-white leading-tight">
                            {member.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex max-w-full rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold leading-snug text-slate-100">
                              {roles[0]}
                            </span>
                            {roles.length > 1 && (
                              <span className="text-xs font-bold text-white/75">
                                +{roles.length - 1} peran lainnya
                              </span>
                            )}
                          </div>
                        </div>

                        <div
                          className={`absolute inset-x-0 bottom-0 z-20 max-h-[76%] overflow-y-auto rounded-t-2xl border-t border-white/20 bg-[#08101c]/95 p-5 shadow-[0_-12px_30px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 ease-out sm:p-6 ${
                            isDetailsOpen
                              ? "pointer-events-auto translate-y-0 opacity-100"
                              : "pointer-events-none translate-y-full opacity-0"
                          }`}
                          aria-hidden={!isDetailsOpen}
                        >
                          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                            Peran · {member.name}
                          </p>
                          <div className="flex max-h-48 flex-wrap gap-2 overflow-y-auto">
                            {roles.map((role) => (
                              <span
                                key={role}
                                className="inline-flex max-w-full items-center rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-semibold leading-snug text-slate-100"
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                          <span className="mt-4 block text-xs font-medium text-slate-400 sm:hidden">
                            Ketuk kartu untuk menutup
                          </span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
