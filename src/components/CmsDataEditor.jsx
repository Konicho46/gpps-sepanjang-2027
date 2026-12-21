import { useRef, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { uploadCmsImage } from "../lib/supabase";

const FIELD_LABELS = {
  id: "ID unik",
  title: "Judul",
  name: "Nama",
  label: "Label",
  subtitle: "Subjudul",
  description: "Deskripsi",
  message: "Pesan",
  role: "Peran",
  period: "Periode",
  year: "Tahun",
  era: "Era",
  caption: "Keterangan",
  date: "Tanggal",
  time: "Waktu",
  day: "Hari",
  category: "Kategori",
  location: "Lokasi",
  featured: "Tandai sebagai acara terbaru",
  image: "Foto",
  images: "Foto album",
  qrisImage: "Foto kode QRIS",
  bank: "Bank",
  accountName: "Nama rekening",
  accountNumber: "Nomor rekening",
  purpose: "Tujuan persembahan",
  missionText: "Teks misi",
  missionCards: "Kartu floating",
  requirements: "Persyaratan",
  toDo: "Langkah yang perlu dilakukan",
  members: "Anggota tim",
  cards: "Kartu kehidupan gereja",
  serviceTimes: "Jadwal ibadah",
  archives: "Arsip sejarah",
  timeline: "Linimasa",
  currentPastor: "Gembala saat ini",
  guides: "Panduan bergabung",
  categories: "Kategori pelayanan",
  accent: "Warna aksen",
  bg: "Warna latar",
};

const EMPTY_ARRAY_TEMPLATES = {
  home: {
    missionCards: {
      label: "Kartu baru",
      image: "",
      bg: "from-slateBlue-700/80 to-navy-900",
    },
  },
  history: {
    archives: {
      id: 0,
      era: "",
      title: "",
      caption: "",
      bg: "from-[#2c4a6e] via-[#1c334d] to-[#111f30]",
      image: "",
    },
    timeline: { year: "", title: "", description: "" },
  },
  "church-life": {
    cards: {
      id: "",
      title: "",
      description: "",
      tag: "",
      accent: "from-slateBlue-700 to-navy-900",
      image: "",
    },
    serviceTimes: { day: "", label: "", time: "" },
  },
  giving: {
    accounts: {
      id: "",
      bank: "",
      accountName: "",
      accountNumber: "",
      purpose: "",
    },
  },
  servant: {
    categories: {
      id: "",
      label: "",
      title: "",
      subtitle: "",
      members: [],
    },
    guides: { id: "", name: "", requirements: [], toDo: [] },
    members: { name: "", role: "", image: "", bg: "from-[#2d4c73] to-[#14253a]" },
  },
  events: {
    "": {
      id: "",
      date: "",
      featured: false,
      category: "",
      image: "",
      title: "",
      time: "",
      location: "",
      description: "",
    },
  },
  gallery: {
    "": { id: "", title: "", date: "", images: [] },
  },
};

function fieldLabel(key) {
  return FIELD_LABELS[key] || key.replace(/([A-Z])/g, " $1");
}

function emptyArrayTemplate(section, key) {
  return EMPTY_ARRAY_TEMPLATES[section]?.[key] || "";
}

function makeNewItem(template, key) {
  if (Array.isArray(template)) return [];
  if (template && typeof template === "object") {
    return Object.fromEntries(
      Object.entries(template).map(([field, value]) => [
        field,
        field === "id"
          ? `baru-${crypto.randomUUID()}`
          : makeNewItem(value, field),
      ])
    );
  }
  if (key === "image") return "";
  if (key === "name" || key === "title" || key === "label") return "Item baru";
  if (key === "bg" || key === "accent") return template;
  if (typeof template === "boolean") return false;
  if (typeof template === "number") return 0;
  return "";
}

function CmsDataEditor({ value, onChange, section, fieldKey = "", depth = 0 }) {
  if (Array.isArray(value)) {
    const isGalleryImages = section === "gallery" && fieldKey === "images";
    const atGalleryLimit = isGalleryImages && value.length >= 10;
    const atHomeCardLimit =
      section === "home" && fieldKey === "missionCards" && value.length >= 5;
    const addDisabled = atGalleryLimit || atHomeCardLimit;

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h4 className="font-bold text-navy-950">
            {fieldLabel(fieldKey) || "Daftar konten"}{" "}
            <span className="font-normal text-slate-500">({value.length})</span>
          </h4>
          <button
            type="button"
            disabled={addDisabled}
            onClick={() =>
              onChange([
                ...value,
                makeNewItem(
                  value[0] ?? emptyArrayTemplate(section, fieldKey),
                  fieldKey
                ),
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-navy-950/15 bg-white px-3 py-1.5 text-sm font-bold text-navy-800 transition hover:bg-[#efede6] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </div>
        {isGalleryImages && (
          <p className="text-sm text-slate-500">
            Maksimal 10 foto WebP untuk setiap album.
          </p>
        )}
        {atHomeCardLimit && (
          <p className="text-sm text-slate-500">
            Beranda menggunakan maksimal lima kartu floating.
          </p>
        )}
        {value.map((item, index) => (
          <div
            key={item && typeof item === "object" ? item.id || index : index}
            className="relative rounded-2xl border border-navy-950/10 bg-white p-4 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
                {fieldLabel(fieldKey)} {index + 1}
              </p>
              <button
                type="button"
                onClick={() =>
                  onChange(value.filter((_, itemIndex) => itemIndex !== index))
                }
                aria-label={`Hapus ${fieldLabel(fieldKey)} ${index + 1}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-crimson-700 transition hover:bg-crimson-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <CmsDataEditor
              value={item}
              section={section}
              fieldKey={fieldKey}
              depth={depth + 1}
              onChange={(nextItem) =>
                onChange(
                  value.map((current, itemIndex) =>
                    itemIndex === index ? nextItem : current
                  )
                )
              }
            />
          </div>
        ))}
        {value.length === 0 && (
          <p className="rounded-xl bg-white p-4 text-sm text-slate-500">
            Belum ada {fieldLabel(fieldKey).toLowerCase()}.
          </p>
        )}
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div
        className={`space-y-4 ${
          depth > 0
            ? "rounded-2xl border border-navy-950/10 bg-[#f7f6f2] p-4 sm:p-5"
            : ""
        }`}
      >
        {Object.entries(value).map(([key, fieldValue]) => (
          <div key={key}>
            <label className="mb-1.5 block text-sm font-bold text-navy-800">
              {fieldLabel(key)}
            </label>
            <CmsDataEditor
              value={fieldValue}
              section={section}
              fieldKey={key}
              depth={depth + 1}
              onChange={(nextValue) => onChange({ ...value, [key]: nextValue })}
            />
          </div>
        ))}
      </div>
    );
  }

  if (typeof value === "boolean") {
    return (
      <input
        type="checkbox"
        checked={value}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 accent-navy-900"
      />
    );
  }

  const isImageField = ["image", "images", "qrisImage"].includes(fieldKey);
  const isLongText =
    ["description", "message", "caption", "requirements", "toDo"].includes(
      fieldKey
    ) || (typeof value === "string" && value.length > 100);

  return (
    <div className={isImageField ? "flex flex-col gap-2 sm:flex-row" : ""}>
      {isLongText ? (
        <textarea
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          rows={3}
          className="w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2.5 text-base text-navy-950 outline-none transition focus:border-slateBlue-500 focus:ring-2 focus:ring-slateBlue-500/15"
        />
      ) : (
        <input
          type="text"
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2.5 text-base text-navy-950 outline-none transition focus:border-slateBlue-500 focus:ring-2 focus:ring-slateBlue-500/15"
        />
      )}
      {isImageField && (
        <ImageUploadButton
          section={section}
          onUpload={(url) => onChange(url)}
        />
      )}
    </div>
  );
}

function ImageUploadButton({ section, onUpload }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    setError("");
    try {
      const url = await uploadCmsImage(file, section);
      onUpload(url);
    } catch (uploadError) {
      setError(uploadError.message || "Foto gagal diunggah.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="shrink-0">
      <input
        ref={inputRef}
        type="file"
        accept={section === "gallery" ? "image/webp" : "image/webp,image/jpeg,image/png"}
        onChange={handleUpload}
        className="hidden"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex h-full min-h-11 items-center justify-center gap-2 rounded-xl border border-navy-950/15 bg-white px-4 py-2 text-sm font-bold text-navy-800 transition hover:bg-[#efede6] disabled:cursor-wait disabled:opacity-60"
      >
        <ImagePlus className="h-4 w-4" />
        {uploading ? "Mengunggah..." : "Unggah"}
      </button>
      {error && (
        <p role="alert" className="mt-1 max-w-48 text-xs text-crimson-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default CmsDataEditor;
