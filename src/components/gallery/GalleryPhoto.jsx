import { useState } from "react";
import { Camera } from "lucide-react";

export default function GalleryPhoto({ item, className = "", fit = "cover" }) {
  const imageFitClass = fit === "contain" ? "object-contain" : "object-cover";
  const [imageFailed, setImageFailed] = useState(false);

  if (!item.image || imageFailed) {
    return (
      <div
        role="img"
        aria-label={`Foto ${item.title} belum ditambahkan`}
        className={`flex items-center justify-center bg-gradient-to-br from-slateBlue-800 to-navy-950 text-slate-300 ${className}`}
      >
        <div className="flex flex-col items-center gap-3 p-6 text-center">
          <Camera className="h-8 w-8 text-gold-300" />
          <span className="text-sm font-semibold">Foto belum ditambahkan</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.alt || item.title}
      onError={() => setImageFailed(true)}
      className={`${imageFitClass} ${className}`}
    />
  );
}
