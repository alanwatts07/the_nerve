export type WeeklyNight = {
  day: "Thursday" | "Friday" | "Saturday";
  title: string;
  blurb: string;
  time: string;
  feature: string;
};

export const venue = {
  name: "The Nerve",
  tagline: "Downtown Haverhill's stage.",
  address: "101-103 Washington Street, Haverhill, MA 01832",
  shortAddress: "101-103 Washington St, Haverhill, MA",
  phone: "(978) 555-0199",
  phoneHref: "tel:+19785550199",
  email: "booking@thenervebar.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=101-103+Washington+Street+Haverhill+MA",
  instagram: "https://instagram.com/thenervebar",
  hours: [
    { day: "Sun – Tue", time: "Closed" },
    { day: "Wednesday", time: "6 PM – 12 AM", note: "Bar Night — no show" },
    { day: "Thursday", time: "6 PM – 12 AM", note: "Open Mic" },
    { day: "Friday", time: "6 PM – 2 AM", note: "Live Bands" },
    { day: "Saturday", time: "6 PM – 1 AM", note: "Karaoke" },
  ] as Array<{ day: string; time: string; note?: string }>,
};

export const thisWeek: WeeklyNight[] = [
  {
    day: "Thursday",
    title: "Open Mic Night",
    blurb:
      "Grab the mic. Songs, stand-up, spoken word — whatever hits. Hosted by Johnny.",
    time: "7 PM – 9 PM",
    feature: "Hosted by Johnny",
  },
  {
    day: "Friday",
    title: "Live Bands",
    blurb:
      "Rotating lineup of local and touring acts. Loud, late, and packed.",
    time: "Doors 8 PM · Music 9 PM",
    feature: "Booking now — check back soon",
  },
  {
    day: "Saturday",
    title: "Karaoke",
    blurb:
      "No shame, no judgment. Thousands of songs, cold drinks, full room. Hosted by DJMC.",
    time: "8 PM – 12:45 AM",
    feature: "Hosted by DJMC",
  },
];

export type Show = {
  date: string;
  dateLabel: string;
  act: string;
  type: "Live Band" | "Open Mic" | "Karaoke" | "Special";
  cover: string;
  /** Band website / ticket page. Renders as the primary action button. */
  website?: string;
  /** Instagram profile or post. Renders as a secondary action button. */
  instagram?: string;
  /** Optional artist/host logo path under /public. Renders as a uniform thumb. */
  logo?: string;
};

const allShows: Show[] = [
  {
    date: "2026-05-28",
    dateLabel: "Thu · May 28",
    act: "Open Mic w/ Johnny",
    type: "Open Mic",
    cover: "No cover · 7–9 PM",
  },
  {
    date: "2026-05-30",
    dateLabel: "Sat · May 30",
    act: "Karaoke w/ DJMC",
    type: "Karaoke",
    cover: "No cover · 8 PM – 12:45 AM",
    website: "https://kara.mattcorwin.dev",
    logo: "/djmc-logo.png",
  },
  {
    date: "2026-06-04",
    dateLabel: "Thu · Jun 4",
    act: "Open Mic w/ Johnny",
    type: "Open Mic",
    cover: "No cover · 7–9 PM",
  },
  {
    date: "2026-06-06",
    dateLabel: "Sat · Jun 6",
    act: "Karaoke w/ DJMC",
    type: "Karaoke",
    cover: "No cover · 8 PM – 12:45 AM",
    website: "https://kara.mattcorwin.dev",
    logo: "/djmc-logo.png",
  },
  {
    date: "2026-06-11",
    dateLabel: "Thu · Jun 11",
    act: "Open Mic w/ Johnny",
    type: "Open Mic",
    cover: "No cover · 7–9 PM",
  },
  {
    date: "2026-06-13",
    dateLabel: "Sat · Jun 13",
    act: "Karaoke w/ DJMC",
    type: "Karaoke",
    cover: "No cover · 8 PM – 12:45 AM",
    website: "https://kara.mattcorwin.dev",
    logo: "/djmc-logo.png",
  },
  {
    date: "2026-06-18",
    dateLabel: "Thu · Jun 18",
    act: "Open Mic w/ Johnny",
    type: "Open Mic",
    cover: "No cover · 7–9 PM",
  },
  {
    date: "2026-06-20",
    dateLabel: "Sat · Jun 20",
    act: "Rotten Apple — Alice in Chains Tribute",
    type: "Special",
    cover: "$20 advance · $25 at the door · 8 PM",
    website: "https://www.rottenapple-usa.com",
    instagram: "https://instagram.com/rottenapple_usa",
    logo: "/rotten-apple.jpg",
  },
];

/**
 * Today's date as a "YYYY-MM-DD" string in the venue's local time (America/New_York),
 * so the cutoff flips at local midnight rather than UTC midnight.
 */
function todayLocalISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(new Date());
}

/**
 * Shows on or after today, in chronological order. Past events drop off
 * automatically. `date` is "YYYY-MM-DD", so a lexicographic compare is correct.
 */
export function getUpcomingShows(): Show[] {
  const today = todayLocalISO();
  return allShows
    .filter((show) => show.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}
