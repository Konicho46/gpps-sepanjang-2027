// Add up to ten .webp photos from public/gallery to each moment.
export const MAX_GALLERY_IMAGES = 10;

export function getGalleryImages(item) {
  return item.images
    .filter((image) => image.toLowerCase().endsWith(".webp"))
    .slice(0, MAX_GALLERY_IMAGES);
}

export const GALLERY_ITEMS = [
  {
    id: "christmas-youth-worship-2026",
    title: "Christmas Youth Worship 2026",
    date: "13 December 2026",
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
        "/gallery/natal-youth-2026/natalyouth-2026-9.webp"]
  },
  {
    id: "retreat-keluarga-2025",
    title: "Retreat Keluarga 2025",
    date: "Maret 2025",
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
