// Add poster files to public/images/events and set each image to its public path.
export const EVENTS = [
  {
    id: "christmas-eve",
    date: "2026-12-24",
    featured: true,
    category: "Special",
    image: null,
    title: "Christmas Eve Candlelight Service",
    time: "18:00 WIB",
    location: "GPPS Sepanjang Main Sanctuary",
    description:
      "Celebrate the birth of Christ with an evening of worship, a short drama, and candle lighting for the whole family.",
  },
  {
    id: "year-end-thanksgiving",
    date: "2026-12-31",
    category: "Worship",
    image: null,
    title: "Year-End Thanksgiving Service",
    time: "19:30 WIB",
    location: "GPPS Sepanjang Main Sanctuary",
    description:
      "Give thanks for the year and entrust every plan for 2027 to God.",
  },
  {
    id: "vision-sunday",
    date: "2027-01-10",
    category: "Community",
    image: null,
    title: "Vision Sunday 2027 & Welcome Lunch",
    time: "11:45 WIB",
    location: "Multipurpose Hall, Level 2",
    description:
      "Meet newcomers, small-group leaders, and the pastoral team over lunch as we share the vision for 2027.",
  },
  {
    id: "ministry-orientation",
    date: "2027-01-23",
    category: "Community",
    image: null,
    title: "Ministry & Creative Team Orientation",
    time: "15:00 WIB",
    location: "GPPS Fellowship Room",
    description:
      "Open to anyone interested in serving in music, multimedia, guest welcome, or GPPS Kids.",
  },
  {
    id: "first-wednesday-prayer",
    date: "2027-02-07",
    category: "Worship",
    image: null,
    title: "First Wednesday: Night of Prayer",
    time: "19:00 WIB",
    location: "GPPS Sepanjang Main Sanctuary",
    description:
      "An evening of praise, worship, and prayer for families, the Sepanjang community, and the church's ministries.",
  },
];

export const ORDERED_EVENTS = [...EVENTS].sort(
  (a, b) =>
    Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
    a.date.localeCompare(b.date)
);

export const HOMEPAGE_EVENTS = ORDERED_EVENTS.slice(0, 6);

export function formatEventDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
