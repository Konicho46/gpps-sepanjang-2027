import { MapPin, Phone, Mail, Instagram, Youtube } from "lucide-react";
import { NAV_PAGES } from "../../data/siteData";
import { useCmsData } from "../../context/CmsContext";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();
  const site = useCmsData("site");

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
                  src={site.churchLogo || "/gpps-logo.jpg"}
                  alt={`Logo ${site.churchName}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-navy-950 tracking-tight">
                  {site.churchName}
                </h3>
                <p className="text-sm text-slate-600">
                  {site.brandSubtitle}
                </p>
              </div>
            </button>
            <p className="text-base text-slate-600 leading-relaxed max-w-sm">
              {site.footerDescription}
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram GPPS Sepanjang"
                className="w-9 h-9 rounded-xl bg-navy-950/5 text-navy-800 hover:bg-gold-300 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={site.social.youthInstagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Youth Bunga Bakung"
                className="w-9 h-9 rounded-xl bg-navy-950/5 text-navy-800 hover:bg-gold-300 hover:text-navy-950 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={site.social.youtube}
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
                  href={site.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Buka lokasi ${site.churchName} di Google Maps`}
                  className="hover:text-navy-950 hover:underline underline-offset-4"
                >
                  {site.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-700 shrink-0" />
                <span>{site.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-700 shrink-0" />
                <span>{site.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <p>© {currentYear} {site.churchName}. Hak cipta dilindungi.</p>
          <p>Visi GPPS Sepanjang {currentYear}</p>
        </div>

        <div className="overflow-hidden pt-8 sm:pt-10">
          <p
            aria-label="GPPS Sepanjang"
            className="footer-workmark block w-full select-none whitespace-nowrap text-center font-extrabold uppercase leading-[0.78] tracking-[-0.065em] text-navy-950/90"
          >
            GPPS Sepanjang
          </p>
        </div>
      </div>
    </footer>
  );
}
