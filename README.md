# GPPS Sepanjang — Vision 2027

Official website of **GPPS Sepanjang** (*Gereja Pentakosta Pusat Surabaya*), built to help congregation members and visitors easily access church history, community life, service schedules, ministry teams, giving information, upcoming events, and photo galleries.

🌐 **Live Demo:** [gppssepanjang.vercel.app](https://gppssepanjang.vercel.app/)

---

## ✨ Features & Pages

* **Home (`/`)** — Hero carousel featuring the latest events and highlights, church service schedule overview (*HomeServices*), interactive scrolling mission statement, and a *What's Coming Up* section.
* **History (`/history`)** — The journey, milestones, and profile of GPPS Sepanjang.
* **Church Life (`/church-life`)** — Overview of congregation activities and community fellowships.
* **Giving (`/giving`)** — Information on tithes, offerings, and ministry support.
* **Servant (`/servant`)** — Directory of ministry teams (Pastors, Vocal & Worship Leaders, Musicians, Media & Production, Dance & Tambourine, and Hospitality & Operations).
* **Event (`/event`)** — Upcoming church events with event cards, poster previews, and detail modals.
* **Gallery (`/gallery`)** — Curated photo albums with album detail pages and an interactive slideshow modal.
* **SPA Routing & Informative Footer** — Smooth client-side navigation powered by React Router, Vercel rewrite configuration (`vercel.json`) to prevent 404 errors on refresh, and a clear footer displaying service times and a direct Google Maps link.

---

## 🛠️ Tech Stack

* **Framework:** React + Vite
* **Styling:** Tailwind CSS & PostCSS
* **Routing:** React Router (`react-router-dom`)
* **Animation:** GSAP & GSAP Draggable
* **CMS/Database:** Supabase
* **Deployment:** Vercel

---

## 📁 Project Structure

```text
gpps-sepanjang-2027/
├── public/
│   ├── connect-cards/         # Images for home connect request cards
│   ├── gallery/               # Photo albums (natal-youth-2026, retreat-keluarga-2025, poster)
│   ├── pastor/
│   ├── bca-logo.webp
│   ├── gpps-logo.jpg
│   ├── gpps-1.webp, gpps-2.jpg … gpps-7.jpg
│   └── pak-moody.jpg, pak-moody-2.JPG
├── src/
│   ├── components/
│   │   ├── admin/             # CMS editor and administration UI
│   │   ├── common/            # Shared layout and animation utilities
│   │   ├── events/            # Event cards, posters, and detail modals
│   │   ├── gallery/           # Gallery photos and slideshow components
│   │   ├── home/              # Homepage hero, mission, schedule, connect cards, and upcoming events
│   │   ├── layout/            # Navbar and footer
│   │   ├── pages/             # Route-level pages
│   │   └── ui/                # Shared UI components (shadcn)
│   ├── context/
│   │   └── CmsContext.jsx
│   ├── data/
│   │   ├── churchLifeData.js
│   │   ├── cmsDefaults.js
│   │   ├── events.js
│   │   ├── galleryData.js
│   │   ├── givingData.js
│   │   ├── historyData.js
│   │   ├── servantData.js
│   │   └── siteData.js
│   ├── hooks/
│   │   └── use-outside-click.jsx
│   ├── lib/
│   │   ├── supabase.js
│   │   └── utils.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── supabase/
│   └── schema.sql
├── .env.example
├── .gitignore
├── components.json
├── index.html
├── jsconfig.json
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
