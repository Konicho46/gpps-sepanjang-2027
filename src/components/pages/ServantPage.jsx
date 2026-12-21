import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, User, Mail } from "lucide-react";
import { SERVANT_CATEGORIES } from "../../data/servantData";
import { CHURCH_INFO } from "../../data/siteData";

const SIDEBAR_ITEMS = [
  ...SERVANT_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.label })),
  { id: "join", label: "Ways To Join" },
];

export default function ServantPage() {
  const [activeTab, setActiveTab] = useState("pastor");
  const sliderRef = useRef(null);

  const currentCategory = SERVANT_CATEGORIES.find((c) => c.id === activeTab);

  const handleSelectTab = (id) => {
    if (id === activeTab) return;
    setActiveTab(id);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollCards = (dir) => {
    if (!sliderRef.current) return;
    const distance = sliderRef.current.clientWidth * 0.72;
    sliderRef.current.scrollBy({
      left: dir === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#12161e] text-white min-h-[70vh] py-12 sm:py-20">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT SIDEBAR — Responsive horizontal pills on HP, vertical sidebar on desktop */}
        <aside className="lg:col-span-3 lg:sticky lg:top-10">
          <nav
            aria-label="Kategori Pelayan"
            className="flex lg:flex-col gap-2 lg:gap-0 overflow-x-auto no-scrollbar lg:border-l border-white/25 lg:pl-5 pb-2 lg:pb-0"
          >
            {SIDEBAR_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`relative whitespace-nowrap text-left py-2 px-4 lg:px-0 rounded-full lg:rounded-none text-base sm:text-xl font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "text-white bg-white/15 lg:bg-transparent lg:translate-x-1"
                      : "text-white/50 hover:text-white/85"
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
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-7 sm:p-12 space-y-6">
              <div className="space-y-3 max-w-2xl">
                <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  Ways To Join
                </h2>
                <p className="text-lg sm:text-xl text-slate-300 leading-snug">
                  Kami percaya setiap jemaat diperlengkapi Tuhan dengan talenta untuk melayani.
                  Mari bergabung bersama Singer, Multimedia, Tamborine, Musician, maupun
                  Ant&apos;s Crew di GPPS Sepanjang!
                </p>
              </div>
              <a
                href={`mailto:${CHURCH_INFO.email}?subject=Bergabung%20Tim%20Pelayanan%20GPPS%20Sepanjang`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e8e2d5] hover:bg-white text-navy-950 font-bold text-sm sm:text-base uppercase tracking-[0.12em] transition"
              >
                <Mail className="w-4 h-4" />
                <span>Hubungi Koordinator</span>
              </a>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
                  {currentCategory?.title}
                </h2>
                <p className="text-base sm:text-xl text-slate-300">
                  {currentCategory?.subtitle}
                </p>
              </div>

              {/* Portrait Cards Carousel with Left/Right Arrows */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => scrollCards("left")}
                  aria-label="Geser ke kiri"
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/25 text-white items-center justify-center transition cursor-pointer active:scale-90"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollCards("right")}
                  aria-label="Geser ke kanan"
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/25 text-white items-center justify-center transition cursor-pointer active:scale-90"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div
                  ref={sliderRef}
                  className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
                >
                  {currentCategory?.members.map((member, index) => (
                    <div
                      key={`${activeTab}-${member.name}`}
                      style={{ animationDelay: `${index * 65}ms` }}
                      className="animate-card-stagger relative shrink-0 w-[245px] sm:w-[295px] aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 snap-start shadow-xl select-none"
                    >
                      {/* Portrait Background */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${member.bg} flex items-center justify-center`}
                      >
                        <div className="w-24 h-24 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white/45 mb-12">
                          <User className="w-12 h-12" />
                        </div>
                      </div>

                      {/* Subtle bottom-only gradient */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-0.5">
                        <h3 className="text-2xl sm:text-[27px] font-extrabold text-white leading-tight">
                          {member.name}
                        </h3>
                        <p className="text-base font-semibold text-slate-200/95">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
