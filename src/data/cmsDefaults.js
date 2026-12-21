import { CHURCH_INFO } from "./siteData";
import {
  CURRENT_PASTOR,
  HISTORY_ARCHIVES,
  HISTORY_TIMELINE,
} from "./historyData";
import { CHURCH_LIFE_CARDS } from "./churchLifeData";
import { GIVING_ACCOUNTS } from "./givingData";
import { SERVANT_CATEGORIES, SERVING_TEAM_GUIDES } from "./servantData";
import { EVENTS } from "./events";
import { GALLERY_ITEMS } from "./galleryData";

export const CMS_SECTIONS = [
  { id: "history", label: "Sejarah" },
  { id: "church-life", label: "Kehidupan Gereja" },
  { id: "giving", label: "Persembahan" },
  { id: "servant", label: "Pelayanan" },
  { id: "events", label: "Acara" },
  { id: "gallery", label: "Galeri" },
];

export const DEFAULT_CMS_CONTENT = {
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
    serviceTimes: CHURCH_INFO.serviceTimes,
  },
  giving: {
    accounts: GIVING_ACCOUNTS,
    qrisImage: "",
  },
  servant: {
    categories: SERVANT_CATEGORIES,
    guides: SERVING_TEAM_GUIDES,
  },
  events: EVENTS,
  gallery: GALLERY_ITEMS,
};
