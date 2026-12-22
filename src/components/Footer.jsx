import { MapPin, Phone, Mail, Instagram, Youtube } from "lucide-react";
import { CHURCH_INFO, NAV_PAGES } from "../data/siteData";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-950/10 bg-[#eeece6] pt-14 pb-10 text-slate-700">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <div className="w-11 h-10 rounded-xl overflow-hidden border border-navy-950/15 bg-white shrink-0">
                <img
                  src="/gpps-logo.jpg"
                  alt="Logo GPPS Sepanjang"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-navy-950 tracking-tight">
                  {CHURCH_INFO.name}
                </h3>
                <p className="text-sm text-slate-600">
                  Gereja Pantekosta Pusat Surabaya
                </p>
              </div>
            </button>
            <p className="text-base text-slate-600 leading-relaxed max-w-sm">
              {CHURCH_INFO.tagline} Jadilah bagian dari keluarga{" "}
              {CHURCH_INFO.name}.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={CHURCH_INFO.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram GPPS Sepanjang"
                className="w-9 h-9 rounded-xl bg-navy-950/5 text-navy-800 hover:bg-gold-300 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CHURCH_INFO.social.youthInstagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Youth Bunga Bakung"
                className="w-9 h-9 rounded-xl bg-navy-950/5 text-navy-800 hover:bg-gold-300 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CHURCH_INFO.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-navy-950/5 text-navy-800 hover:bg-gold-300 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gold-700">
              Halaman
            </h4>
            <ul className="space-y-2 text-base">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="text-slate-700 hover:text-navy-950 transition-colors cursor-pointer"
                >
                  Beranda
                </button>
              </li>
              {NAV_PAGES.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(p.id)}
                    className="text-slate-700 hover:text-navy-950 transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gold-700">
              Kontak
            </h4>
            <ul className="space-y-3 text-base text-slate-700">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-700 shrink-0 mt-1" />
                <a
                  href={CHURCH_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka lokasi ${CHURCH_INFO.name} di Google Maps`}
                  className="hover:text-navy-950 hover:underline underline-offset-4"
                >
                  {CHURCH_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-700 shrink-0" />
                <span>{CHURCH_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-700 shrink-0" />
                <span>{CHURCH_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© {currentYear} {CHURCH_INFO.name}. Hak cipta dilindungi.</p>
          <p>Visi GPPS Sepanjang {currentYear}</p>
        </div>
      </div>
    </footer>
  );
}
