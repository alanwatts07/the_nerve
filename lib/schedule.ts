import { notOverYet } from "./live";
export type WeeklyNight = {
  day: string;
  title: string;
  blurb: string;
  time: string;
  feature: string;
  /** Still looking for acts: the card links to the sign-up form. */
  booking?: boolean;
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
    { day: "Sunday", time: "4 PM – 12 AM" },
    { day: "Monday", time: "Closed" },
    { day: "Tuesday", time: "6 PM – 12 AM" },
    { day: "Wednesday", time: "6 PM – 12 AM" },
    { day: "Thursday", time: "6 PM – 12 AM", note: "DJ Double Vision 8 PM – close" },
    { day: "Friday", time: "6 PM – 2 AM", note: "Bands & DJs when booked" },
    { day: "Saturday", time: "6 PM – 1 AM", note: "Karaoke or a band" },
  ] as Array<{ day: string; time: string; note?: string }>,
};

/**
 * One-off hours (holidays). During the week leading up to the date, that weekday's row in Hours shows these
 * instead of the regular hours, then it goes back to normal on its own. Opens/closes feed Google (24h clock).
 */
export const specialHours = [
  { date: "2026-12-31", time: "6 PM – 1 AM", note: "New Year's Eve · DJ 8 PM – 1 AM", opens: "18:00", closes: "01:00" },
];

/** Haverhill's date today as YYYY-MM-DD. */
function venueToday(now: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now);
}

/** The Hours list for the coming week: regular hours, with any holiday in the next 7 days swapped in. */
export function hoursThisWeek(now = new Date()) {
  const today = venueToday(now);
  const week = new Date(Date.parse(today + "T00:00:00Z") + 6 * 86_400_000).toISOString().slice(0, 10);
  return venue.hours.map((h) => {
    const s = specialHours.find((x) => {
      const day = new Date(x.date + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
      return day === h.day && x.date >= today && x.date <= week;
    });
    return s ? { day: h.day, time: s.time, note: s.note, special: true } : { ...h, special: false };
  });
}

/** Bands that have already played The Nerve. Shown as "Who's played here". */
export const pastActs = ["Prospect Hill", "Slip Biscuit", "The Hard Passes", "Hell on Heels", "Rotten Apple"];

export const thisWeek: WeeklyNight[] = [
  {
    day: "Sun · Tue · Wed",
    title: "The Bar's Open",
    blurb:
      "Laid-back nights with music on the system and room to hang out. The easiest nights to book the whole place for your party.",
    time: "Sun 4 PM – 12 AM · Tue & Wed 6 PM – 12 AM",
    feature: "Sundays from 4 PM",
  },
  {
    day: "Thursday",
    title: "DJ Double Vision",
    blurb:
      "DJ Double Vision on the decks every Thursday from 8 PM on.",
    time: "Open 6 PM · DJ 8 PM – close",
    feature: "Every Thursday",
  },
  {
    day: "Friday",
    title: "Bands & DJs",
    blurb:
      "We're booking bands and DJs for Fridays. Check the calendar below to see who's on this week.",
    time: "Bar opens 6 PM",
    feature: "Booking now",
    booking: true,
  },
  {
    day: "Saturday",
    title: "Saturday Night",
    blurb:
      "Karaoke most Saturdays, with thousands of songs and a full room. When a band is booked, they get the stage. Check the calendar for this week.",
    time: "9 PM – 12 AM",
    feature: "Karaoke most weeks",
  },
];

export type Show = {
  date: string;
  dateLabel: string;
  act: string;
  type: "Live Band" | "DJ Set" | "Karaoke" | "Special";
  cover: string;
  /** Band website / ticket page. Renders as the primary action button. */
  website?: string;
  /** Instagram profile or post. Renders as a secondary action button. */
  instagram?: string;
  /** Facebook page, for acts with no site or Instagram. Renders as a secondary action button. */
  facebook?: string;
  /** The show's Facebook event page (RSVP / "Going"). Renders as a "Facebook event" button. */
  event?: string;
  /** A promo video (e.g. a Facebook reel). Renders as a "Watch the video" button. */
  video?: string;
  /** Optional artist/host logo path under /public. Renders as a uniform thumb. */
  logo?: string;
};

/** A residency that repeats every week on a fixed weekday. */
type RecurringNight = Omit<Show, "date" | "dateLabel"> & {
  /** 0 = Sunday … 6 = Saturday. */
  weekday: number;
  /** First night of the residency ("YYYY-MM-DD"). The full calendar doesn't invent nights before this. */
  since?: string;
};

/**
 * The weekly residencies. These auto-fill into the calendar — no need to add
 * dated rows by hand. A {@link specialShows} entry on the same date overrides
 * the residency for that day (e.g. a touring band bumps DJMC's karaoke).
 */
const recurringNights: RecurringNight[] = [
  {
    weekday: 4, // Thursday, every week from Dec 17, 2026
    since: "2026-12-17",
    act: "DJ Double Vision",
    type: "DJ Set",
    cover: "No cover · 8 PM – close",
    facebook: "https://www.facebook.com/PlatformDjMixMastaBlendsCuts",
    logo: "/dj-double-vision.jpg",
  },
];

/**
 * DJMC's karaoke nights come live from the karaoke app's schedule (kara.mattcorwin.dev/api/schedule), so a
 * cancelled, moved or extra night shows up here without editing this site. If the feed can't be reached, the
 * calendar falls back to this weekly Saturday night.
 */
/** How many upcoming karaoke Saturdays the "What's next" list shows. */
const KARAOKE_LISTED = 3;
const KARAOKE_FEED = "https://kara.mattcorwin.dev/api/schedule?venue=nerve&count=12";
const karaokeFallback: RecurringNight = {
  weekday: 6, // Saturday
  act: "Karaoke w/ DJMC",
  type: "Karaoke",
  cover: "No cover · 9 PM – 12 AM",
  website: "https://kara.mattcorwin.dev",
  logo: "/djmc-logo.png",
};

type FeedEvent = {
  venue: string;
  date: string;
  startLabel: string;
  endLabel: string;
  kind: string;
  kindLabel: string;
  title: string | null;
  postponed: boolean;
};

/** The karaoke app's upcoming nights at The Nerve as calendar rows, or null if the feed is unreachable. */
async function karaokeFromFeed(count = 12): Promise<Array<Omit<Show, "dateLabel">> | null> {
  try {
    const res = await fetch(KARAOKE_FEED.replace("count=12", `count=${count}`), { next: { revalidate: 600 } });
    if (!res.ok) return null;
    const { events } = (await res.json()) as { events: FeedEvent[] };
    return events
      // Only karaoke nights at The Nerve. The feed is already filtered to this venue; check again here anyway.
      .filter((e) => /nerve/i.test(e.venue) && e.kind === "karaoke" && !e.postponed)
      .map((e) => ({
        date: e.date,
        act: e.title ?? `${e.kindLabel} w/ DJMC`,
        type: "Karaoke" as const,
        cover: `No cover · ${e.startLabel} – ${e.endLabel}`.replace(/:00/g, ""),
        website: "https://kara.mattcorwin.dev",
        logo: "/djmc-logo.png",
      }));
  } catch {
    return null;
  }
}

/** "9 PM – 12 AM" for the next karaoke night, for the Saturday card. Null if unknown. */
export async function nextKaraokeTime(): Promise<string | null> {
  const nights = await karaokeFromFeed();
  const k = nights?.find((n) => n.type === "Karaoke");
  return k ? k.cover.replace("No cover · ", "") : null;
}

/**
 * One-off shows. A special on a given date REPLACES any residency that would
 * otherwise land on that date. `dateLabel` is generated, so only the data
 * fields are needed here.
 */
const specialShows: Array<Omit<Show, "dateLabel">> = [
  {
    date: "2026-12-24",
    act: "DJ Double Vision: Christmas Eve",
    type: "DJ Set",
    cover: "8 PM – 11:30 PM",
    logo: "/dj-double-vision.jpg",
  },
  {
    date: "2026-12-31",
    act: "DJ Double Vision: New Year's Eve",
    type: "DJ Set",
    cover: "8 PM – 1 AM",
    facebook: "https://www.facebook.com/PlatformDjMixMastaBlendsCuts",
    video: "https://www.facebook.com/reel/1017863817634065",
    logo: "/dj-double-vision.jpg",
  },
  {
    date: "2027-01-16",
    act: "Hell on Heels",
    type: "Live Band",
    cover: "No cover · 9 PM – 12 AM",
    facebook: "https://www.facebook.com/profile.php?id=100064003544460",
    event: "https://www.facebook.com/events/1935275024285599",
    logo: "/hell-on-heels.jpg",
  },
  {
    date: "2026-12-11",
    act: "DJ Danny Jones",
    type: "DJ Set",
    cover: "9 PM – 1 AM",
  },
  {
    date: "2026-06-20",
    act: "Rotten Apple (Alice in Chains tribute)",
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
export function todayLocalISO(): string {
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
/** Dates the bar is closed (holidays). Nothing is listed on these, even a weekly night. Add dates as "YYYY-MM-DD". */
const closedDates = new Set(["2026-12-25"]);

/** Every show from startISO through endISO (inclusive), specials overriding residencies, closed days skipped. */
function buildShows(
  startISO: string,
  endISO: string,
  feed: Array<Omit<Show, "dateLabel">> | null,
  includeFallback: boolean,
): Show[] {
  const residencies = feed || !includeFallback ? recurringNights : [...recurringNights, karaokeFallback];
  const feedByDate = new Map((feed ?? []).map((k) => [k.date, k]));
  const specialsByDate = new Map(specialShows.map((s) => [s.date, s]));
  const cursor = new Date(startISO + "T00:00:00Z");
  const end = new Date(endISO + "T00:00:00Z");
  const shows: Show[] = [];
  while (cursor <= end) {
    const iso = cursor.toISOString().slice(0, 10);
    const special = specialsByDate.get(iso);
    if (closedDates.has(iso)) {
      // Closed for a holiday: skip the day.
    } else if (special) {
      shows.push({ ...special, dateLabel: formatDateLabel(cursor) });
    } else {
      const fromFeed = feedByDate.get(iso);
      const night = residencies.find((n) => n.weekday === cursor.getUTCDay() && (!n.since || iso >= n.since));
      if (fromFeed) {
        shows.push({ ...fromFeed, dateLabel: formatDateLabel(cursor) });
      } else if (night) {
        const { weekday: _weekday, since: _since, ...rest } = night;
        shows.push({ ...rest, date: iso, dateLabel: formatDateLabel(cursor) });
      }
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return shows;
}

/** Earliest month the full calendar lets you page back to. */
export const CALENDAR_FIRST_MONTH = "2026-06";
/** The full calendar looks this many months ahead. */
export const CALENDAR_MONTHS_AHEAD = 6;

/**
 * Everything in one month ("YYYY-MM") for the full calendar page: bands, DJs and karaoke, past and future. Past
 * karaoke nights aren't listed (the karaoke feed only knows what's coming), so the past shows bands, specials and DJ
 * nights; that's what people look back for anyway.
 */
export async function getMonthShows(month: string): Promise<Show[]> {
  const [y, m] = month.split("-").map(Number);
  const startISO = new Date(Date.UTC(y, m - 1, 1)).toISOString().slice(0, 10);
  const endISO = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
  const todayISO = todayLocalISO();
  const feed = endISO >= todayISO ? await karaokeFromFeed(40) : [];
  // Only fall back to "every Saturday" karaoke for future days when the feed is down.
  const past = startISO < todayISO ? buildShows(startISO, endISO, feed ?? [], false).filter((s) => s.date < todayISO) : [];
  const future = endISO >= todayISO
    ? buildShows(startISO > todayISO ? startISO : todayISO, endISO, feed, true)
    : [];
  return [...past, ...future].sort((a, b) => a.date.localeCompare(b.date));
}

export async function getUpcomingShows(): Promise<Show[]> {
  const feed = await karaokeFromFeed();
  const [y, m, d] = todayLocalISO().split("-").map(Number);
  // Anchor everything at UTC midnight so weekday/label math is DST-immune. Start at YESTERDAY so a show that runs
  // past midnight (9 PM – 1 AM) stays listed, and keeps its "Happening now" pill, until it actually ends.
  const todayISO = new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
  const startISO = new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10);
  const endISO = new Date(Date.UTC(y, m - 1 + HORIZON_MONTHS, d)).toISOString().slice(0, 10);
  const shows = buildShows(startISO, endISO, feed, true);

  // Keep the lineup from reading like a karaoke ad: only the next few karaoke Saturdays are listed. Bands and
  // specials always show (and a booked band already replaces karaoke on its Saturday above).
  let karaokeShown = 0;
  return shows
    .filter((s) => s.date >= todayISO || notOverYet(s.date, s.cover)) // last night's show only while it's still on
    .sort((a, b) => a.date.localeCompare(b.date))
    .filter((s) => s.type !== "Karaoke" || ++karaokeShown <= KARAOKE_LISTED);
}
