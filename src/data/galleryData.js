// Add up to ten .webp photos from public/gallery to each moment.
export const MAX_GALLERY_IMAGES = 10;

const INDONESIAN_MONTHS = [
  "januari",
  "februari",
  "maret",
  "april",
  "mei",
  "juni",
  "juli",
  "agustus",
  "september",
  "oktober",
  "november",
  "desember",
];

export function toGalleryMonth(value) {
  if (typeof value !== "string") return "";
  const normalized = value.trim();
  const monthValue = normalized.match(/^(\d{4})-(0[1-9]|1[0-2])(?:-\d{2})?$/);
  if (monthValue) return `${monthValue[1]}-${monthValue[2]}`;

  const legacyValue = normalized.match(/^(?:\d{1,2}\s+)?([^\s]+)\s+(\d{4})$/);
  if (!legacyValue) return "";
  const monthIndex = INDONESIAN_MONTHS.indexOf(legacyValue[1].toLowerCase());
  if (monthIndex < 0) return "";

  return `${legacyValue[2]}-${String(monthIndex + 1).padStart(2, "0")}`;
}

export function formatGalleryDate(value) {
  const monthValue = toGalleryMonth(value);
  if (!monthValue) return typeof value === "string" ? value : "";

  const [year, month] = monthValue.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function getGalleryYear(value) {
  return toGalleryMonth(value).slice(0, 4);
}

export function getGalleryImages(item) {
  return item.images
    .filter((image) => image.toLowerCase().endsWith(".webp"))
    .slice(0, MAX_GALLERY_IMAGES);
}

export const GALLERY_ITEMS = [
  {
    id: "christmas-youth-worship-2026",
    title: "Ibadah Natal Pemuda 2026",
    date: "2026-12",
    images: [
        "/gallery/natal-youth-2026/natalyouth-2026.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-1.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-2.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-3.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-4.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-5.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-6.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-7.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-8.webp",
        "/gallery/natal-youth-2026/natalyouth-2026-9.webp"
    ]
  },
  {
    id: "retreat-keluarga-2025",
    title: "Retret Keluarga 2025",
    date: "2025-03",
    images: [
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-1.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-2.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-3.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-4.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-5.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-6.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-7.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-8.webp",
        "/gallery/retreat-keluarga-2025/retreatkeluarga-2025-9.webp"
    ]
  },
];
