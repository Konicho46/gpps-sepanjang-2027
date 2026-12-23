import { CHURCH_INFO, MISSION_TEXT } from "./siteData";
import {
  CURRENT_PASTOR,
  HISTORY_ARCHIVES,
  HISTORY_TIMELINE,
} from "./historyData";
import { CHURCH_LIFE_CARDS } from "./churchLifeData";
import { GIVING_ACCOUNTS } from "./givingData";
import { SERVANT_CATEGORIES } from "./servantData";
import { EVENTS } from "./events";
import { GALLERY_ITEMS } from "./galleryData";

export const CMS_NAVIGATION = [
  {
    id: "home",
    label: "Beranda",
    items: [
      {
        id: "home-mission",
        label: "Teks misi",
        section: "home",
        path: ["missionText"],
        description: "Atur teks misi yang ditampilkan di beranda.",
      },
      {
        id: "home-cards",
        label: "Kartu floating",
        section: "home",
        path: ["missionCards"],
        description: "Kelola kartu gambar yang tampil di beranda.",
      },
      {
        id: "home-connect",
        label: "Langkah Selanjutnya",
        section: "connect",
        path: [],
        description: "Kelola pilihan dan detail popup di beranda.",
      },
    ],
  },
  {
    id: "history",
    label: "Sejarah",
    items: [
      {
        id: "history-pastor",
        label: "Gembala saat ini",
        section: "history",
        path: ["currentPastor"],
      },
      {
        id: "history-archives",
        label: "Arsip sejarah",
        section: "history",
        path: ["archives"],
      },
      {
        id: "history-timeline",
        label: "Linimasa",
        section: "history",
        path: ["timeline"],
      },
    ],
  },
  {
    id: "church-life",
    label: "Kehidupan Gereja",
    items: [
      {
        id: "church-life-cards",
        label: "Komunitas & pelayanan",
        section: "church-life",
        path: ["cards"],
      },
      {
        id: "church-life-schedule",
        label: "Jadwal ibadah",
        section: "church-life",
        path: ["serviceTimes"],
      },
    ],
  },
  {
    id: "giving",
    label: "Persembahan",
    items: [
      {
        id: "giving-accounts",
        label: "Rekening persembahan",
        section: "giving",
        path: ["accounts"],
      },
      {
        id: "giving-qris",
        label: "QRIS",
        section: "giving",
        path: ["qrisImage"],
      },
    ],
  },
  {
    id: "servant",
    label: "Pelayanan",
    items: [
      {
        id: "servant-teams",
        label: "Tim pelayanan",
        section: "servant",
        path: ["categories"],
      },
    ],
  },
  {
    id: "events",
    label: "Acara",
    items: [
      {
        id: "events-list",
        label: "Daftar acara",
        section: "events",
        path: [],
      },
    ],
  },
  {
    id: "gallery",
    label: "Galeri",
    items: [
      {
        id: "gallery-albums",
        label: "Album foto",
        section: "gallery",
        path: [],
      },
    ],
  },
  {
    id: "site",
    label: "Identitas Situs",
    items: [
      {
        id: "site-info",
        label: "Informasi & kontak",
        section: "site",
        path: [],
      },
    ],
  },
];

export const DEFAULT_CMS_CONTENT = {
  home: {
    missionText: MISSION_TEXT,
    missionCards: [
      {
        label: "Anak GPPS",
        image: "",
        bg: "from-slateBlue-700/80 to-navy-900",
      },
      {
        label: "Pujian",
        image: "",
        bg: "from-gold-500/80 to-[#6e4c17]",
      },
      {
        label: "Pemuda",
        image: "",
        bg: "from-navy-800 to-slateBlue-800",
      },
      {
        label: "Komunitas",
        image: "",
        bg: "from-slateBlue-600/75 to-navy-900",
      },
      {
        label: "Vision 2027",
        image: "",
        bg: "from-crimson-600/80 to-navy-950",
      },
    ],
  },
  connect: {
    eyebrow: "Langkah Selanjutnya",
    title: "Ya, saya ingin:",
    description:
      "Pilih hal yang ingin Anda lakukan. Kami ingin berjalan bersama Anda dalam setiap langkah.",
    requests: [
      {
        id: "menerima-yesus",
        title: "Menerima Yesus / Berkomitmen Kembali",
        detail:
          "Kami siap menemani Anda berbincang tentang langkah iman, mengenal Tuhan Yesus, dan bertumbuh dalam kehidupan bersama Tuhan.",
        image: "/connect-cards/menerima-yesus.jpg",
        imageAlt: "Jemaat GPPS Sepanjang bersekutu bersama",
      },
      {
        id: "baptisan",
        title: "Baptisan",
        detail:
          "Sampaikan ketertarikan Anda untuk dibaptis. Tim gereja dapat menjelaskan makna baptisan dan membantu Anda mengetahui langkah persiapannya.",
        image: "/connect-cards/baptisan.jpg",
        imageAlt: "Jemaat memuji Tuhan bersama dalam ibadah",
      },
      {
        id: "connect-group",
        title: "Bergabung Connect Group",
        detail:
          "Connect Group menjadi kesempatan untuk membangun relasi, berdoa, dan bertumbuh bersama. Hubungi kami untuk mengetahui kelompok yang sesuai.",
        image: "/connect-cards/connect-group.jpg",
        imageAlt: "Jemaat berkumpul dalam kegiatan bersama",
      },
      {
        id: "kesaksian",
        title: "Kesaksian",
        detail:
          "Kami senang mendengar cerita Anda. Hubungi gereja untuk menyampaikan kesaksian dan membicarakan cara membagikannya.",
        image: "/connect-cards/kesaksian.jpg",
        imageAlt: "Pelayanan firman di GPPS Sepanjang",
      },
      {
        id: "permintaan-doa",
        title: "Permintaan Doa / Konseling",
        detail:
          "Jika Anda memiliki pergumulan atau membutuhkan dukungan doa, silakan hubungi gereja agar tim dapat menindaklanjuti kebutuhan Anda.",
        image: "/connect-cards/permintaan-doa.jpg",
        imageAlt: "Jemaat mengikuti ibadah bersama",
      },
      {
        id: "pemberkatan-pernikahan",
        title: "Pemberkatan Pernikahan",
        detail:
          "Hubungi gereja untuk membicarakan rencana pemberkatan pernikahan serta informasi dan persiapan yang perlu diketahui.",
        image: "/connect-cards/pemberkatan-pernikahan.jpg",
        imageAlt: "Jemaat merayakan momen bersama",
      },
      {
        id: "penyerahan-anak",
        title: "Penyerahan Anak",
        detail:
          "Kami dapat membantu Anda mengetahui lebih lanjut tentang penyerahan anak dan langkah yang perlu dipersiapkan bersama keluarga.",
        image: "/connect-cards/penyerahan-anak.jpg",
        imageAlt: "Anak-anak beribadah di GPPS Sepanjang",
      },
    ],
  },
  history: {
    currentPastor: { ...CURRENT_PASTOR, image: "/pak-moody.jpg" },
    archives: HISTORY_ARCHIVES.map((archive) => ({
      ...archive,
      image: archive.image || "",
    })),
    timeline: HISTORY_TIMELINE,
  },
  "church-life": {
    cards: CHURCH_LIFE_CARDS.map((card) => ({
      ...card,
      image: card.image || "",
    })),
    serviceTimes: CHURCH_INFO.serviceTimes.map((service) => ({
      ...service,
      image: service.image || "",
    })),
  },
  giving: {
    accounts: GIVING_ACCOUNTS,
    qrisImage: "",
  },
  servant: {
    categories: SERVANT_CATEGORIES,
  },
  events: EVENTS,
  gallery: GALLERY_ITEMS,
  site: {
    churchName: CHURCH_INFO.name,
    brandSubtitle: "Gereja Pantekosta Pusat Surabaya",
    churchLogo: "/gpps-logo.jpg",
    footerDescription: `${CHURCH_INFO.tagline} Jadilah bagian dari keluarga ${CHURCH_INFO.name}.`,
    address: CHURCH_INFO.address,
    mapUrl: CHURCH_INFO.mapUrl,
    phone: CHURCH_INFO.phone,
    email: CHURCH_INFO.email,
    social: { ...CHURCH_INFO.social },
  },
};
