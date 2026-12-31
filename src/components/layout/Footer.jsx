import { ArrowRight, MapPin, Phone, Mail, Instagram, Youtube } from "lucide-react";
import { useCmsData } from "../../context/CmsContext";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();
  const site = useCmsData("site");
  const footerLinks = [
    { id: "acara", label: "Acara" },
    { id: "kehidupan-gereja", label: "Kehidupan Gereja" },
    { id: "galeri", label: "Galeri" },
  ];

  return (
    <footer className="bg-[#091525] px-5 py-10 text-white sm:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col items-center gap-8">
          <div className="footer-workmark-wrap w-full overflow-hidden" aria-label="GPPS Sepanjang">
            <svg
              viewBox="0 0 1210 170"
              className="footer-workmark-svg h-auto w-full"
              role="img"
              aria-label="GPPS Sepanjang"
            >
              <text
                x="0"
                y="140"
                textLength="1210"
                lengthAdjust="spacingAndGlyphs"
                className="fill-white/[0.055] font-bold"
                style={{ fontSize: 180, letterSpacing: "-0.04em" }}
              >
                GPPS Sepanjang
              </text>
            </svg>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("acara")}
            className="group flex items-center gap-2 text-xl font-semibold text-white transition-colors hover:text-gold-300 sm:text-2xl"
          >
            Acara Mendatang
            <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mt-10 flex w-full flex-col gap-8 lg:mt-12">
          <div className="h-px w-full bg-white/10" />

          <div className="flex flex-col items-start gap-8 lg:flex-row lg:justify-end">
            <div className="flex w-full flex-1 flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="flex items-center gap-2 text-left"
              >
                <img
                  src={site.churchLogo || "/gpps-logo.jpg"}
                  alt={`Logo ${site.churchName}`}
                  className="h-8 w-8 rounded-lg bg-white object-cover"
                />
                <span className="text-sm text-slate-400">{site.churchName}</span>
              </button>

              <a
                href={`tel:${site.phone}`}
                className="flex items-start gap-2 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{site.phone}</span>
              </a>

              <a
                href={site.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span className="max-w-md">{site.address}</span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-2 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{site.email}</span>
              </a>

              <div className="mt-1 flex items-center gap-2">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram GPPS Sepanjang"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-gold-300"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={site.social.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube GPPS Sepanjang"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-gold-300"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3 lg:min-w-[240px] lg:grid-cols-1">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="cursor-pointer text-left text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-slate-500">
            © {currentYear} {site.churchName}. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
