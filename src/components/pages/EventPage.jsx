import { useState } from "react";
import { Clock, MapPin, Check, ArrowRight, Sparkles } from "lucide-react";
import { EVENTS } from "../../data/eventData";

const CATEGORIES = ["Semua", "Ibadah", "Komunitas", "Spesial"];

export default function EventPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [rsvpedIds, setRsvpedIds] = useState([]);

  const latestEvent = EVENTS.find((ev) => ev.latest) || EVENTS[0];
  const otherEvents = EVENTS.filter((ev) => ev.id !== latestEvent.id);

  const filteredEvents =
    activeCategory === "Semua"
      ? otherEvents
      : otherEvents.filter((ev) => ev.category === activeCategory);

  const toggleRsvp = (id) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isLatestRegistered = rsvpedIds.includes(latestEvent.id);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-20 space-y-12">
      {/* 1 BIG Featured Card — Latest Event */}
      <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-navy-900 via-[#1a3456] to-slateBlue-800 border border-white/15 overflow-hidden shadow-2xl p-7 sm:p-12">
        <div className="pointer-events-none absolute inset-0 hero-sunbeams opacity-70" />
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold-400/20 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-400/20 text-gold-300 border border-gold-300/35 text-sm font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                Latest Event
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-white text-sm font-bold">
                {latestEvent.category}
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[0.98]">
              {latestEvent.title}
            </h2>

            <p className="text-lg sm:text-xl text-slate-200 leading-snug">
              {latestEvent.description}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-base font-semibold text-gold-200">
              <span>
                {latestEvent.day} {latestEvent.month} {latestEvent.year}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <Clock className="w-4 h-4 text-gold-300 shrink-0" />
                {latestEvent.time}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-200">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0" />
                {latestEvent.location}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleRsvp(latestEvent.id)}
            className={`shrink-0 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-bold uppercase tracking-[0.12em] transition cursor-pointer active:scale-95 shadow-xl ${
              isLatestRegistered
                ? "bg-gold-400 text-navy-950"
                : "bg-[#e8e2d5] hover:bg-white text-navy-950"
            }`}
          >
            {isLatestRegistered ? (
              <>
                <Check className="w-5 h-5" />
                <span>Tersimpan</span>
              </>
            ) : (
              <>
                <span>Saya Hadir</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter & Upcoming List */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1">
            <span className="inline-block text-sm font-bold uppercase tracking-[0.18em] text-gold-300">
              Kalender Lainnya
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Acara Mendatang
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-white/20 text-white border-white/30"
                      : "bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {filteredEvents.map((ev) => {
            const isRegistered = rsvpedIds.includes(ev.id);
            return (
              <div
                key={ev.id}
                className="rounded-2xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/15 p-5 sm:p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="w-16 sm:w-20 rounded-2xl bg-navy-900 border border-white/15 py-3 px-2 text-center shrink-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-gold-300">
                      {ev.month}
                    </span>
                    <span className="block text-2xl sm:text-3xl font-extrabold text-white leading-none my-0.5">
                      {ev.day}
                    </span>
                    <span className="block text-xs font-semibold text-slate-400">
                      {ev.year}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="inline-block px-3 py-0.5 rounded-full text-xs font-bold bg-slateBlue-500/20 text-slateBlue-200 border border-slateBlue-400/25">
                      {ev.category}
                    </span>
                    <h4 className="text-2xl font-extrabold text-white leading-tight">
                      {ev.title}
                    </h4>
                    <p className="text-base text-slate-300 max-w-2xl leading-snug">
                      {ev.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-medium text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-gold-300" />
                        {ev.time}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-gold-300" />
                        {ev.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleRsvp(ev.id)}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold border transition cursor-pointer shrink-0 active:scale-95 ${
                    isRegistered
                      ? "bg-gold-400/20 text-gold-300 border-gold-400/40"
                      : "bg-white/10 hover:bg-white/20 text-white border-white/20"
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Tersimpan</span>
                    </>
                  ) : (
                    <>
                      <span>Saya Hadir</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
