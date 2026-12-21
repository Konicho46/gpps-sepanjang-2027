export const CHURCH_INFO = {
  name: "GPPS Sepanjang",
  fullName: "Surabaya Central Pentecostal Church — Sepanjang Congregation",
  tagline: "Growing Together in Faith, Love, and Truth.",
  visionBadge: "GPPS Sepanjang · Vision 2027",
  address:
    "Jl. Raya Ketegan No.30, Ketegan, Kec. Taman, Kabupaten Sidoarjo, Jawa Timur 61257",
  mapUrl: "https://maps.app.goo.gl/GLrG3TY1y6pVmY8E9",
  phone: "(031) 000-0000",
  email: "info@gppssepanjang.org",
  social: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
  },
  serviceTimes: [
    {
      label: "Evening Prayer Meeting",
      day: "Thursday",
      time: "19:00–20:30 WIB",
    },
    {
      label: "Bunga Bakung Youth Prayer Fellowship",
      day: "Friday",
      time: "19:00–21:00 WIB",
    },
    {
      label: "General Worship Service 1",
      day: "Sunday",
      time: "06:30–08:00 WIB",
    },
    {
      label: "General Worship Service 2",
      day: "Sunday",
      time: "08:30–10:00 WIB",
    },
    {
      label: "Sunday School",
      day: "Sunday",
      time: "08:30–10:00 WIB",
    },
    {
      label: "Bunga Bakung Youth Worship",
      day: "Sunday",
      time: "10:30–12:00 WIB",
    },
  ],
};

export const NAV_PAGES = [
  { id: "history", label: "History" },
  { id: "church-life", label: "Church Life" },
  { id: "giving", label: "Giving" },
  { id: "servant", label: "Servant" },
  { id: "event", label: "Events" },
  { id: "gallery", label: "Gallery" },
];

// Put media in public/images/banners. Use image/webp or video/webm and set its type and path.
// Example: mediaType: "video", mediaSrc: "/images/banners/history.webm"
export const PAGE_BANNERS = {
  home: {
    mediaType: "image",
    mediaSrc: "/gallery/natalyouth-2026.webp",
  },
  history: { title: "History", mediaType: "image", mediaSrc: null },
  "church-life": { title: "Church Life", mediaType: "image", mediaSrc: null },
  giving: { title: "Giving", mediaType: "image", mediaSrc: null },
  servant: { title: "Servant", mediaType: "image", mediaSrc: null },
  event: { title: "Events", mediaType: "image", mediaSrc: null },
  gallery: {
    title: "Church Moments",
    mediaType: "image",
    mediaSrc: null,
  },
};

export const PAGE_VERSES = {
  home: {
    verse: "Your word is a lamp to my feet and a light for my path.",
    ref: "Psalm 119:105",
  },
  history: {
    verse: "I know the plans I have for you—plans to give you hope and a future.",
    ref: "Jeremiah 29:11",
  },
  "church-life": {
    verse: "How good and pleasant it is when we live together in unity.",
    ref: "Psalm 133:1",
  },
  giving: {
    verse: "God loves a cheerful giver.",
    ref: "2 Corinthians 9:7",
  },
  servant: {
    verse: "Serve one another with the gifts you have received.",
    ref: "1 Peter 4:10",
  },
  event: {
    verse: "Rejoice in the Lord always. I will say it again: Rejoice!",
    ref: "Philippians 4:4",
  },
  gallery: {
    verse: "Let the favor of the Lord our God be upon us, and establish the work of our hands.",
    ref: "Psalm 90:17",
  },
};

export const MISSION_TEXT =
  "We exist to share Christ with those who don't know Him and lead those who do into a growing relationship with Him.";
