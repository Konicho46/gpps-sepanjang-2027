import { MapPin, Phone, Mail, Instagram, Youtube, Facebook } from "lucide-react";
import { CHURCH_INFO, NAV_PAGES } from "../data/siteData";

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#08101c] border-t border-white/10 text-slate-300 pt-14 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <div className="w-11 h-10 rounded-xl overflow-hidden border border-white/20 bg-white shrink-0">
                <img
                  src="/gpps-logo.jpg"
                  alt="Logo GPPS Sepanjang"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white tracking-tight">
                  {CHURCH_INFO.name}
                </h3>
                <p className="text-[11px] text-slateBlue-300">
                  Gereja Pentakosta Pusat Surabaya
                </p>
              </div>
            </button>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Bertumbuh bersama dalam iman, kasih, dan kebenaran. Mari menjadi bagian dari
              keluarga besar {CHURCH_INFO.name}.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={CHURCH_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold-400 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CHURCH_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold-400 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={CHURCH_INFO.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-gold-400 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-300">
              Pages
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              {NAV_PAGES.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(p.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-300">
              Jadwal Ibadah
            </h4>
            <ul className="space-y-2.5 text-sm">
              {CHURCH_INFO.serviceTimes.map((s) => (
                <li key={s.label}>
                  <span className="font-semibold text-white block">{s.label}</span>
                  <span className="text-xs text-slate-400">
                    {s.day}, {s.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-300">
              Kontak
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-1" />
                <span>{CHURCH_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-300 shrink-0" />
                <span>{CHURCH_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-300 shrink-0" />
                <span>{CHURCH_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2027 {CHURCH_INFO.name}. All rights reserved.</p>
          <p>Visi GPPS Sepanjang 2027</p>
        </div>
      </div>
    </footer>
  );
}
