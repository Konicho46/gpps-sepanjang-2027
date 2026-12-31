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
  { id: "sejarah", label: "Sejarah" },
  { id: "kehidupan-gereja", label: "Kehidupan Gereja" },
  { id: "persembahan", label: "Persembahan" },
  { id: "pelayanan", label: "Pelayanan" },
  { id: "acara", label: "Acara" },
  { id: "galeri", label: "Galeri" },
];

// Put media in public/images/banners. Use image/webp or video/webm and set its type and path.
// Example: mediaType: "video", mediaSrc: "/images/banners/sejarah.webm"
export const PAGE_BANNERS = {
  home: {
    mediaType: "image",
    mediaSrc: "/gallery/natal-youth-2026/natalyouth-2026.webp",
  },
  sejarah: { title: "Sejarah", mediaType: "image", mediaSrc: "../gpps-2.jpg" },
  "kehidupan-gereja": { title: "Kehidupan Gereja", mediaType: "image", mediaSrc: "../gpps-3.jpg" },
  persembahan: { title: "Persembahan", mediaType: "image", mediaSrc: "../gpps-4.jpg" },
  pelayanan: { title: "Pelayanan", mediaType: "image", mediaSrc: "../gpps-5.jpg" },
  acara: { title: "Acara", mediaType: "image", mediaSrc: "../gpps-6.jpg" },
  galeri: {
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
  sejarah: {
    verse: "Tuhan menyediakan rancangan yang membawa pengharapan dan masa depan.",
    ref: "Yeremia 29:11",
  },
  "kehidupan-gereja": {
    verse: "Sungguh indah ketika kita hidup bersama dalam kerukunan.",
    ref: "Mazmur 133:1",
  },
  persembahan: {
    verse: "Tuhan berkenan kepada orang yang memberi dengan sukacita.",
    ref: "2 Korintus 9:7",
  },
  pelayanan: {
    verse: "Gunakanlah karunia yang diterima untuk saling melayani.",
    ref: "1 Petrus 4:10",
  },
  acara: {
    verse: "Bersukacitalah senantiasa di dalam Tuhan.",
    ref: "Filipi 4:4",
  },
  galeri: {
    verse: "Kiranya kasih karunia Tuhan menyertai dan meneguhkan pekerjaan kita.",
    ref: "Mazmur 90:17",
  },
};

export const MISSION_TEXT =
  "Kami hadir untuk memperkenalkan Kristus kepada mereka yang belum mengenal-Nya dan menuntun mereka yang telah percaya untuk terus bertumbuh bersama-Nya.";
