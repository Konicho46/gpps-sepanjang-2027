const CHURCH_ADDRESS =
  "Jl. Raya Ketegan No.30, Ketegan, Kec. Taman, Kabupaten Sidoarjo, Jawa Timur 61257";

export const CHURCH_INFO = {
  name: "GPPS Sepanjang",
  fullName: "Gereja Pantekosta Pusat Surabaya — Jemaat Sepanjang",
  tagline: "Bertumbuh Bersama dalam Iman, Kasih, dan Kebenaran.",
  visionBadge: "GPPS Sepanjang · Visi 2027",
  address: CHURCH_ADDRESS,
  mapUrl: "https://maps.app.goo.gl/GLrG3TY1y6pVmY8E9",
  phone: "(031) 000-0000",
  email: "info@gppssepanjang.org",
  social: {
    instagram: "https://www.instagram.com/gpps_sepanjang/",
    youthInstagram: "https://www.instagram.com/youthbungabakung/",
    youtube: "https://www.youtube.com/@GPPSSEPANJANG",
  },
  serviceTimes: [
    {
      label: "Ibadah Doa Malam",
      day: "Kamis",
      time: "19:00–20:30 WIB",
      location: CHURCH_ADDRESS,
    },
    {
      label: "Persekutuan Doa Pemuda Bunga Bakung",
      day: "Jumat",
      time: "19:00–21:00 WIB",
      location: CHURCH_ADDRESS,
    },
    {
      label: "Ibadah Raya Umum Sesi 1",
      day: "Minggu",
      time: "06:30–08:00 WIB",
      location: CHURCH_ADDRESS,
    },
    {
      label: "Ibadah Raya Umum Sesi 2",
      day: "Minggu",
      time: "08:30–10:00 WIB",
      location: CHURCH_ADDRESS,
    },
    {
      label: "Ibadah Sekolah Minggu",
      day: "Minggu",
      time: "08:30–10:00 WIB",
      location: CHURCH_ADDRESS,
    },
    {
      label: "Ibadah Pemuda Bunga Bakung",
      day: "Minggu",
      time: "10:30–12:00 WIB",
      location: CHURCH_ADDRESS,
    },
  ],
};

export const NAV_PAGES = [
  { id: "history", label: "Sejarah" },
  { id: "church-life", label: "Kehidupan Gereja" },
  { id: "giving", label: "Persembahan" },
  { id: "servant", label: "Pelayanan" },
  { id: "event", label: "Acara" },
  { id: "gallery", label: "Galeri" },
];

// Put media in public/images/banners. Use image/webp or video/webm and set its type and path.
// Example: mediaType: "video", mediaSrc: "/images/banners/history.webm"
export const PAGE_BANNERS = {
  home: {
    mediaType: "image",
    mediaSrc: "/gallery/natal-youth-2026/natalyouth-2026.webp",
  },
  history: { title: "Sejarah", mediaType: "image", mediaSrc: "../gpps-2.jpg" },
  "church-life": { title: "Kehidupan Gereja", mediaType: "image", mediaSrc: "../gpps-3.jpg" },
  giving: { title: "Persembahan", mediaType: "image", mediaSrc: "../gpps-4.jpg" },
  servant: { title: "Pelayanan", mediaType: "image", mediaSrc: "../gpps-5.jpg" },
  event: { title: "Acara", mediaType: "image", mediaSrc: "../gpps-6.jpg" },
  gallery: {
    title: "Momen Gereja",
    mediaType: "image",
    mediaSrc: "../gpps-7.jpg",
  },
};

export const PAGE_VERSES = {
  home: {
    verse: "Firman-Mu menuntun setiap langkah dan menerangi jalan hidupku.",
    ref: "Mazmur 119:105",
  },
  history: {
    verse: "Tuhan menyediakan rancangan yang membawa pengharapan dan masa depan.",
    ref: "Yeremia 29:11",
  },
  "church-life": {
    verse: "Sungguh indah ketika kita hidup bersama dalam kerukunan.",
    ref: "Mazmur 133:1",
  },
  giving: {
    verse: "Tuhan berkenan kepada orang yang memberi dengan sukacita.",
    ref: "2 Korintus 9:7",
  },
  servant: {
    verse: "Gunakanlah karunia yang diterima untuk saling melayani.",
    ref: "1 Petrus 4:10",
  },
  event: {
    verse: "Bersukacitalah senantiasa di dalam Tuhan.",
    ref: "Filipi 4:4",
  },
  gallery: {
    verse: "Kiranya kasih karunia Tuhan menyertai dan meneguhkan pekerjaan kita.",
    ref: "Mazmur 90:17",
  },
};

export const MISSION_TEXT =
  "Kami hadir untuk memperkenalkan Kristus kepada mereka yang belum mengenal-Nya dan menuntun mereka yang telah percaya untuk terus bertumbuh bersama-Nya.";
