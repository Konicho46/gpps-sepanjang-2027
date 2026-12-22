// Add poster files to public/images/events and set each image to its public path.
export const EVENTS = [
  {
    id: "christmas-eve",
    date: "2026-12-24",
    featured: true,
    category: "Event",
    image: null,
    title: "Ibadah Malam Natal dengan Lilin",
    time: "18:00 WIB",
    location: "Ruang Ibadah Utama GPPS Sepanjang",
    description:
      "Rayakan kelahiran Kristus dalam ibadah malam yang diisi pujian, drama singkat, dan penyalaan lilin bersama keluarga.",
  },
  {
    id: "year-end-thanksgiving",
    date: "2026-12-31",
    category: "Ibadah",
    image: null,
    title: "Ibadah Ucapan Syukur Akhir Tahun",
    time: "19:30 WIB",
    location: "Ruang Ibadah Utama GPPS Sepanjang",
    description:
      "Mari mengucap syukur atas penyertaan Tuhan sepanjang tahun dan menyerahkan rencana tahun 2027 kepada-Nya.",
  },
  {
    id: "vision-sunday",
    date: "2027-01-10",
    category: "Event",
    image: null,
    title: "Minggu Visi 2027 & Makan Siang Penyambutan",
    time: "11:45 WIB",
    location: "Aula Serbaguna, Lantai 2",
    description:
      "Berkenalan dengan jemaat baru, pemimpin kelompok kecil, dan tim penggembalaan sambil berbagi visi gereja untuk tahun 2027.",
  },
  {
    id: "ministry-orientation",
    date: "2027-01-23",
    category: "Event",
    image: null,
    title: "Orientasi Tim Pelayanan dan Kreatif",
    time: "15:00 WIB",
    location: "Ruang Persekutuan GPPS Sepanjang",
    description:
      "Terbuka bagi siapa saja yang tertarik melayani di bidang musik, multimedia, penyambutan tamu, atau pelayanan anak GPPS.",
  },
  {
    id: "first-wednesday-prayer",
    date: "2027-02-07",
    category: "Ibadah",
    image: null,
    title: "Rabu Pertama: Malam Doa",
    time: "19:00 WIB",
    location: "Ruang Ibadah Utama GPPS Sepanjang",
    description:
      "Malam pujian, penyembahan, dan doa bagi keluarga, masyarakat Sepanjang, serta pelayanan gereja.",
  },
];

export function sortEvents(events) {
  return [...events].sort(
  (a, b) =>
    Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
    a.date.localeCompare(b.date)
);
}

export function normalizeEventCategory(category) {
  return category === "Ibadah" ? "Ibadah" : "Event";
}

export const ORDERED_EVENTS = sortEvents(EVENTS);

export const HOMEPAGE_EVENTS = ORDERED_EVENTS.slice(0, 6);

export function formatEventDate(date) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
