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
  address: "103 Washington Street, Haverhill, MA 01832",
  shortAddress: "103 Washington St, Haverhill, MA",
  phone: "(978) 555-0199",
  phoneHref: "tel:+19785550199",
  email: "booking@thenervebar.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=103+Washington+Street+Haverhill+MA",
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
    time: "Bar opens 6 PM · Music 8–10 PM",
    feature: "Booking now — check back soon",
  },
  {
    day: "Saturday",
    title: "Karaoke",
    blurb:
      "No shame, no judgment. Thousands of songs, cold drinks, full room. Hosted by DJMC.",
    time: "9:30 PM – 12:45 AM",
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

/** A residency that repeats every week on a fixed weekday. */
type RecurringNight = Omit<Show, "date" | "dateLabel"> & {
  /** 0 = Sunday … 6 = Saturday. */
  weekday: number;
};

/**
 * The weekly residencies. These auto-fill into the calendar — no need to add
 * dated rows by hand. A {@link specialShows} entry on the same date overrides
 * the residency for that day (e.g. a touring band bumps DJMC's karaoke).
 */
const recurringNights: RecurringNight[] = [
  {
    weekday: 4, // Thursday
    act: "Open Mic w/ Johnny",
    type: "Open Mic",
    cover: "No cover · 7–9 PM",
  },
  {
    weekday: 6, // Saturday
    act: "Karaoke w/ DJMC",
    type: "Karaoke",
    cover: "No cover · 9:30 PM – 12:45 AM",
    website: "https://kara.mattcorwin.dev",
    logo: "/djmc-logo.png",
  },
];

/**
 * One-off shows. A special on a given date REPLACES any residency that would
 * otherwise land on that date. `dateLabel` is generated, so only the data
 * fields are needed here.
 */
const specialShows: Array<Omit<Show, "dateLabel">> = [
  {
    date: "2026-06-20",
    act: "Rotten Apple — Alice in Chains Tribute",
    type: "Special",
    cover: "$20 advance · $25 at the door · 8 PM",
    website: "https://www.rottenapple-usa.com",
    instagram: "https://instagram.com/rottenapple_usa",
    logo: "/rotten-apple.jpg",
  },
];

/** How far ahead the calendar fills with recurring nights. */
const HORIZON_MONTHS = 2;

/**
 * Today's date as a "YYYY-MM-DD" string in the venue's local time
 * (America/New_York), so the cutoff flips at local midnight, not UTC midnight.
 */
function todayLocalISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(new Date());
}

/** "Thu · Jun 4" for a UTC-anchored date. */
function formatDateLabel(date: Date): string {
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "UTC",
  }).format(date);
  const month = new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
  }).format(date);
  return `${weekday} · ${month} ${date.getUTCDate()}`;
}

/**
 * Every show from today through {@link HORIZON_MONTHS} months out, in
 * chronological order: recurring residencies expanded date-by-date, with
 * {@link specialShows} overriding the residency on any shared date. Past
 * events fall off automatically.
 */
export function getUpcomingShows(): Show[] {
  const [y, m, d] = todayLocalISO().split("-").map(Number);
  // Anchor everything at UTC midnight so weekday/label math is DST-immune.
  const cursor = new Date(Date.UTC(y, m - 1, d));
  const end = new Date(Date.UTC(y, m - 1 + HORIZON_MONTHS, d));

  const specialsByDate = new Map(specialShows.map((s) => [s.date, s]));
  const shows: Show[] = [];

  while (cursor <= end) {
    const iso = cursor.toISOString().slice(0, 10);
    const special = specialsByDate.get(iso);
    if (special) {
      shows.push({ ...special, dateLabel: formatDateLabel(cursor) });
    } else {
      const night = recurringNights.find((n) => n.weekday === cursor.getUTCDay());
      if (night) {
        const { weekday: _weekday, ...rest } = night;
        shows.push({ ...rest, date: iso, dateLabel: formatDateLabel(cursor) });
      }
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return shows.sort((a, b) => a.date.localeCompare(b.date));
}
