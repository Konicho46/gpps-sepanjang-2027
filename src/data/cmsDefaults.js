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

export const CMS_SECTIONS = [
  { id: "home", label: "Beranda" },
  { id: "history", label: "Sejarah" },
  { id: "church-life", label: "Kehidupan Gereja" },
  { id: "giving", label: "Persembahan" },
  { id: "servant", label: "Pelayanan" },
  { id: "events", label: "Acara" },
  { id: "gallery", label: "Galeri" },
  { id: "site", label: "Identitas Situs" },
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
