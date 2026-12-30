import { Fragment, useId, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ImagePlus,
  Pencil,
  Plus,
  Trash2,
  Video,
} from "lucide-react";
import { formatGalleryDate, toGalleryMonth } from "../../data/galleryData";
import { uploadCmsImage, uploadCmsVideo } from "../../lib/supabase";

const FIELD_LABELS = {
  id: "ID unik",
  title: "Judul",
  name: "Nama",
  churchName: "Nama gereja",
  brandSubtitle: "Subjudul brand",
  churchLogo: "Logo gereja",
  footerDescription: "Deskripsi footer",
  label: "Label",
  eyebrow: "Label bagian",
  subtitle: "Subjudul",
  description: "Deskripsi",
  detail: "Detail popup",
  imageAlt: "Deskripsi foto",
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
  address: "Alamat",
  mapUrl: "Tautan Google Maps",
  phone: "Nomor telepon",
  whatsappPhone: "Nomor WhatsApp (HP)",
  email: "Email",
  social: "Media sosial",
  instagram: "Instagram GPPS",
  youthInstagram: "Instagram Youth",
  youtube: "YouTube",
  featured: "Tandai sebagai acara terbaru",
  image: "Foto",
  teamImage: "Foto utama tim",
  logo: "Logo bank",
  images: "Foto album",
  qrisImage: "Foto kode QRIS",
  bank: "Bank",
  accountName: "Nama rekening",
  accountNumber: "Nomor rekening",
  purpose: "Tujuan persembahan",
  missionText: "Teks misi",
  missionVideo: "Video latar (WebM)",
  heroImages: "Foto latar beranda",
  requests: "Pilihan langkah selanjutnya",
  requirements: "Persyaratan",
  toDo: "Langkah yang perlu dilakukan",
  cards: "Kartu kehidupan gereja",
  serviceTimes: "Jadwal ibadah",
  archives: "Arsip sejarah",
  timeline: "Linimasa",
  currentPastor: "Gembala saat ini",
  categories: "Kategori pelayanan",
  accent: "Warna aksen",
  bg: "Warna latar",
};

const EMPTY_ARRAY_TEMPLATES = {
  connect: {
    requests: {
      id: "",
      title: "",
      detail: "",
      image: "",
      imageAlt: "",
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
    serviceTimes: { day: "", label: "", time: "", location: "", image: "" },
  },
  giving: {
    accounts: {
      id: "",
      bank: "",
      logo: "",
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
      description: "",
      teamImage: "",
      requirements: [],
      toDo: [],
    },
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

function getItemSummary(item, index) {
  if (typeof item === "string") return item.trim() || `Item ${index + 1}`;
  if (!item || typeof item !== "object") return `Item ${index + 1}`;
  const summary = [
    "title",
    "label",
    "name",
    "bank",
    "accountName",
    "era",
    "date",
    "day",
    "year",
  ]
    .map((key) => item[key])
    .find((value) => typeof value === "string" && value.trim());
  return summary || `Item ${index + 1}`;
}

function getItemDetail(item) {
  if (!item || typeof item !== "object") return "";
  return [
    "era",
    "date",
    "year",
    "day",
    "time",
    "category",
    "subtitle",
    "detail",
    "location",
    "purpose",
    "accountNumber",
    "caption",
    "description",
  ]
    .map((key) => item[key])
    .find((value) => typeof value === "string" && value.trim()) || "";
}

function getItemImage(item) {
  if (!item || typeof item !== "object") return "";
  return item.image || item.teamImage || item.logo || item.images?.[0] || "";
}

function MoveItemButtons({ label, index, onMove, canMoveUp, canMoveDown }) {
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        onClick={() => onMove(index, index - 1)}
        disabled={!canMoveUp}
        aria-label={`Pindahkan ${label} ${index + 1} ke atas`}
        title="Pindahkan ke atas"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-navy-700 transition hover:bg-[#efede6] disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => onMove(index, index + 1)}
        disabled={!canMoveDown}
        aria-label={`Pindahkan ${label} ${index + 1} ke bawah`}
        title="Pindahkan ke bawah"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-navy-700 transition hover:bg-[#efede6] disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ArrowDown className="h-4 w-4" />
      </button>
    </div>
  );
}

function ArrayItemEditor({
  item,
  index,
  fieldKey,
  section,
  onChange,
  onRemove,
  onMove,
  canMoveUp,
  canMoveDown,
  itemLabel,
}) {
  const [expanded, setExpanded] = useState(false);
  const rawSummary = getItemSummary(item, index);
  const rawDetail = getItemDetail(item);
  const summary =
    section === "gallery" && rawSummary === item?.date
      ? formatGalleryDate(rawSummary)
      : rawSummary;
  const detail =
    section === "gallery" && rawDetail === item?.date
      ? formatGalleryDate(rawDetail)
      : rawDetail;
  const image = getItemImage(item);

  return (
    <Fragment>
      <tr className="align-middle">
        <td className="px-3 py-3 text-sm text-slate-500 sm:px-4">
          {index + 1}
        </td>
        <td className="min-w-48 px-3 py-3 sm:px-4">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((current) => !current)}
            className="flex w-full min-w-0 items-center gap-2 text-left"
          >
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold text-navy-800">
                {summary}
              </span>
              {detail && (
                <span className="mt-0.5 block truncate text-xs text-slate-500">
                  {detail}
                </span>
              )}
            </span>
          </button>
        </td>
        <td className="w-20 px-3 py-2 sm:px-4">
          {image ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-12 w-16 rounded-lg bg-[#f1f0e8] object-cover"
            />
          ) : (
            <span className="text-xs text-slate-400">—</span>
          )}
        </td>
        <td className="px-2 py-2 sm:px-3">
          <div className="flex items-center justify-end">
            <MoveItemButtons
              label={fieldLabel(itemLabel).toLowerCase()}
              index={index}
              onMove={onMove}
              canMoveUp={canMoveUp}
              canMoveDown={canMoveDown}
            />
            <button
              type="button"
              onClick={() => setExpanded((current) => !current)}
              aria-label={`${expanded ? "Tutup" : "Edit"} ${fieldLabel(itemLabel).toLowerCase()} ${index + 1}`}
              aria-expanded={expanded}
              title={expanded ? "Tutup" : "Edit"}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-navy-700 transition hover:bg-[#efede6]"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Hapus ${fieldLabel(itemLabel).toLowerCase()} ${index + 1}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-crimson-700 transition hover:bg-crimson-50"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </td>
      </tr>
      {expanded && (
        <tr>
          <td
            colSpan={4}
            className="border-t border-navy-950/10 bg-[#f7f6f2] p-3 sm:p-5"
          >
            <CmsDataEditor
              value={item}
              section={section}
              fieldKey={fieldKey}
              depth={1}
              label={itemLabel}
              onChange={onChange}
            />
          </td>
        </tr>
      )}
    </Fragment>
  );
}

function CmsDataEditor({
  value,
  onChange,
  section,
  fieldKey = "",
  depth = 0,
  label = "",
}) {
  const inputId = useId();

  if (Array.isArray(value)) {
    const itemLabel =
      fieldKey || (section === "gallery" ? "Album" : "Item");
    const isGalleryImages = section === "gallery" && fieldKey === "images";
    const isHeroImages = section === "home" && fieldKey === "heroImages";
    const atGalleryLimit = isGalleryImages && value.length >= 10;
    const moveItem = (fromIndex, toIndex) => {
      if (toIndex < 0 || toIndex >= value.length) return;
      const nextValue = [...value];
      const [movedItem] = nextValue.splice(fromIndex, 1);
      nextValue.splice(toIndex, 0, movedItem);
      onChange(nextValue);
    };

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h4 className="font-bold text-navy-950">
            {fieldLabel(fieldKey) || "Daftar konten"}{" "}
            <span className="font-normal text-slate-500">({value.length})</span>
          </h4>
          <button
            type="button"
            disabled={atGalleryLimit}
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
        {isHeroImages && (
          <MultiImageUploadButton
            section={section}
            onUpload={(urls) => onChange([...value, ...urls])}
          />
        )}
        {isGalleryImages && (
          <p className="text-sm text-slate-500">
            Maksimal 10 foto WebP untuk setiap album.
          </p>
        )}
        {isGalleryImages || isHeroImages ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {value.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="flex min-w-0 items-center gap-2 rounded-xl border border-navy-950/10 bg-white p-2"
              >
                {image && (
                  <img
                    src={image}
                    alt={`Pratinjau foto ${index + 1}`}
                    className="h-12 w-16 shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <label className="mb-1 block text-xs font-bold text-slate-500">
                    Foto {index + 1}
                  </label>
                  <CmsDataEditor
                    value={image}
                    section={section}
                    fieldKey={fieldKey}
                    depth={depth + 1}
                    onChange={(nextImage) =>
                      onChange(
                        value.map((current, itemIndex) =>
                          itemIndex === index ? nextImage : current
                        )
                      )
                    }
                  />
                </div>
                <MoveItemButtons
                  label="foto"
                  index={index}
                  onMove={moveItem}
                  canMoveUp={index > 0}
                  canMoveDown={index < value.length - 1}
                />
                <button
                  type="button"
                  onClick={() =>
                    onChange(value.filter((_, itemIndex) => itemIndex !== index))
                  }
                  aria-label={`Hapus foto ${index + 1}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-crimson-700 transition hover:bg-crimson-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-navy-950/10">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-[#f7f6f2] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="w-12 px-3 py-3 font-bold sm:px-4">No.</th>
                  <th className="px-3 py-3 font-bold sm:px-4">Konten</th>
                  <th className="w-20 px-3 py-3 font-bold sm:px-4">Foto</th>
                  <th className="w-36 px-2 py-3 text-right font-bold sm:px-3">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-950/10">
                {value.map((item, index) => (
                  <ArrayItemEditor
                    key={item?.id ?? `item-${index}`}
                    item={item}
                    index={index}
                    fieldKey={fieldKey}
                    itemLabel={itemLabel}
                    section={section}
                    onRemove={() =>
                      onChange(
                        value.filter((_, itemIndex) => itemIndex !== index)
                      )
                    }
                    onMove={moveItem}
                    canMoveUp={index > 0}
                    canMoveDown={index < value.length - 1}
                    onChange={(nextItem) =>
                      onChange(
                        value.map((current, itemIndex) =>
                          itemIndex === index ? nextItem : current
                        )
                      )
                    }
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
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
              {section === "gallery" && key === "date"
                ? "Bulan & tahun"
                : fieldLabel(key)}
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
      <div className="flex items-center gap-3">
        {label && (
          <label htmlFor={inputId} className="text-sm font-bold text-navy-800">
            {label}
          </label>
        )}
        <input
          id={inputId}
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
          className="h-5 w-5 accent-navy-900"
        />
      </div>
    );
  }

  const isImageField = [
    "image",
    "images",
    "heroImages",
    "logo",
    "churchLogo",
    "qrisImage",
    "teamImage",
  ].includes(fieldKey);
  const isVideoField = fieldKey === "missionVideo";
  const isEventCategory = section === "events" && fieldKey === "category";
  const isEventDate = section === "events" && fieldKey === "date";
  const isEventTime = section === "events" && fieldKey === "time";
  const isGalleryDate = section === "gallery" && fieldKey === "date";
  const isPhoneField = section === "site" && fieldKey === "whatsappPhone";
  const timeInputValue =
    typeof value === "string" ? value.match(/\b\d{2}:\d{2}\b/)?.[0] || "" : "";
  const isLongText =
    [
      "description",
      "footerDescription",
      "missionText",
      "message",
      "caption",
      "requirements",
      "toDo",
    ].includes(fieldKey) || (typeof value === "string" && value.length > 100);

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-bold text-navy-800">
          {label}
        </label>
      )}
      <div
        className={
          isImageField || isVideoField ? "flex flex-col gap-2 sm:flex-row" : ""
        }
      >
        {isEventCategory ? (
          <select
            id={inputId}
            value={value === "Ibadah" ? "Ibadah" : "Event"}
            onChange={(event) => onChange(event.target.value)}
            className="w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2.5 text-base text-navy-950 outline-none transition focus:border-slateBlue-500 focus:ring-2 focus:ring-slateBlue-500/15"
          >
            <option value="Ibadah">Ibadah</option>
            <option value="Event">Event</option>
          </select>
        ) : isEventDate || isEventTime ? (
          <input
            id={inputId}
            type={isEventDate ? "date" : "time"}
            step={isEventTime ? "60" : undefined}
            value={isEventDate ? value ?? "" : timeInputValue}
            onChange={(event) =>
              onChange(
                isEventTime && event.target.value
                  ? `${event.target.value} WIB`
                  : event.target.value
              )
            }
            className="w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2.5 text-base text-navy-950 outline-none transition focus:border-slateBlue-500 focus:ring-2 focus:ring-slateBlue-500/15"
          />
        ) : isGalleryDate ? (
          <input
            id={inputId}
            type="month"
            value={toGalleryMonth(value)}
            onChange={(event) => onChange(event.target.value)}
            className="w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2.5 text-base text-navy-950 outline-none transition focus:border-slateBlue-500 focus:ring-2 focus:ring-slateBlue-500/15"
          />
        ) : isLongText ? (
          <textarea
            id={inputId}
            value={value ?? ""}
            onChange={(event) => onChange(event.target.value)}
            rows={3}
            className="w-full rounded-xl border border-navy-950/15 bg-white px-3 py-2.5 text-base text-navy-950 outline-none transition focus:border-slateBlue-500 focus:ring-2 focus:ring-slateBlue-500/15"
          />
        ) : (
          <input
            id={inputId}
            type={isPhoneField ? "tel" : "text"}
            inputMode={isPhoneField ? "tel" : undefined}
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
        {isVideoField && (
          <VideoUploadButton
            section={section}
            onUpload={(url) => onChange(url)}
          />
        )}
      </div>
      {isVideoField && value && (
        <video
          src={value}
          controls
          preload="metadata"
          className="aspect-video w-full max-w-xl rounded-xl bg-navy-950"
        />
      )}
      {isVideoField && (
        <p className="text-xs text-slate-500">
          Format WebM. Gunakan video singkat dan terkompresi agar beranda tetap
          ringan.
        </p>
      )}
      {isPhoneField && (
        <p className="text-xs text-slate-500">
          Masukkan nomor HP, misalnya 081234567890 atau +6281234567890.
        </p>
      )}
      {isGalleryDate && (
        <p className="text-xs text-slate-500">
          Pilih bulan dan tahun acara album.
        </p>
      )}
    </div>
  );
}

function MultiImageUploadButton({ section, onUpload }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async (event) => {
    const files = [...(event.target.files || [])];
    event.target.value = "";
    if (!files.length) return;

    setUploading(true);
    setError("");
    try {
      const urls = [];
      for (const file of files) {
        urls.push(await uploadCmsImage(file, section));
      }
      onUpload(urls);
    } catch (uploadError) {
      setError(uploadError.message || "Foto gagal diunggah.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/webp,image/jpeg,image/png"
        onChange={handleUpload}
        className="hidden"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-2 rounded-xl border border-navy-950/15 bg-white px-4 py-2.5 text-sm font-bold text-navy-800 transition hover:bg-[#efede6] disabled:cursor-wait disabled:opacity-60"
      >
        <ImagePlus className="h-4 w-4" />
        {uploading ? "Mengunggah foto..." : "Unggah beberapa foto"}
      </button>
      {error && (
        <p role="alert" className="mt-1 text-xs text-crimson-700">
          {error}
        </p>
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

function VideoUploadButton({ section, onUpload }) {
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
      const url = await uploadCmsVideo(file, section);
      onUpload(url);
    } catch (uploadError) {
      setError(uploadError.message || "Video gagal diunggah.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="shrink-0">
      <input
        ref={inputRef}
        type="file"
        accept="video/webm,.webm"
        onChange={handleUpload}
        className="hidden"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex h-full min-h-11 items-center justify-center gap-2 rounded-xl border border-navy-950/15 bg-white px-4 py-2 text-sm font-bold text-navy-800 transition hover:bg-[#efede6] disabled:cursor-wait disabled:opacity-60"
      >
        <Video className="h-4 w-4" />
        {uploading ? "Mengunggah..." : "Unggah video"}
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
