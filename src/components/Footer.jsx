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
                <p className="text-sm text-slateBlue-300">
                  Surabaya Central Pentecostal Church
                </p>
              </div>
            </button>
            <p className="text-base text-slate-300 leading-relaxed max-w-sm">
              Growing together in faith, love, and truth. Become part of the
              {` ${CHURCH_INFO.name}`} family.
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
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gold-300">
              Pages
            </h4>
            <ul className="space-y-2 text-base">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              {NAV_PAGES.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(p.id)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gold-300">
              Contact
            </h4>
            <ul className="space-y-3 text-base text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-300 shrink-0 mt-1" />
                <a
                  href={CHURCH_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${CHURCH_INFO.name} on Google Maps`}
                  className="hover:text-white hover:underline underline-offset-4"
                >
                  {CHURCH_INFO.address}
                </a>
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

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
          <p>© 2027 {CHURCH_INFO.name}. All rights reserved.</p>
          <p>GPPS Sepanjang Vision 2027</p>
        </div>
      </div>
    </footer>
  );
}
