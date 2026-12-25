// Is a show on right now? Times come from the show's cover line ("No cover · 8 PM – 11 PM") and are read as
// Haverhill wall-clock time, so this works the same for every visitor wherever they are.

const TIME = /(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/gi;

/** Minutes since midnight for each "8 PM" / "12:45 AM" in the text, in order. */
function times(text: string): number[] {
  return [...text.matchAll(TIME)].map(([, h, m, ap]) => {
    const hour = (Number(h) % 12) + (ap.toUpperCase() === "PM" ? 12 : 0);
    return hour * 60 + Number(m ?? 0);
  });
}

/** Hours past midnight the bar closes, by weekday (0 = Sunday): midnight most nights, 2 AM Friday, 1 AM Saturday. */
const CLOSE_AFTER_MIDNIGHT = [0, 0, 0, 0, 0, 2, 1];

/** Haverhill's current wall-clock time as a UTC-anchored timestamp (so it compares with show times built the same way). */
function venueNow(now: Date): number {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(now).map((x) => [x.type, x.value]),
  );
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
}

/**
 * True while the show is on: from its start time to its end time (past midnight counts, e.g. 9 PM – 1 AM).
 * "8 PM – late" → until closing (midnight; 2 AM Fri; 1 AM Sat). No end time listed → assume three hours. No time at all → never "live" (we don't guess).
 */
/** The show's start and end as venue wall-clock timestamps, or null if no time is listed (we don't guess). */
function showWindow(date: string, cover: string): { start: number; end: number } | null {
  const t = times(cover);
  if (!t.length) return null;
  const [y, m, d] = date.split("-").map(Number);
  const day = Date.UTC(y, m - 1, d);
  const start = day + t[0] * 60_000;
  // "8 PM – late" / "– close" → on until that night's closing time. Otherwise no end listed → assume three hours.
  const open = t.length === 1 && /late|close/i.test(cover);
  const closeAt = day + (24 + CLOSE_AFTER_MIDNIGHT[new Date(day).getUTCDay()]) * 3_600_000;
  let end = t.length > 1 ? day + t[1] * 60_000 : open ? closeAt : start + 3 * 3_600_000;
  if (end <= start) end += 24 * 3_600_000; // ends after midnight
  return { start, end };
}

export function isLive(date: string, cover: string, now = new Date()): boolean {
  const w = showWindow(date, cover);
  if (!w) return false;
  const n = venueNow(now);
  return n >= w.start && n < w.end;
}

/** True if the show hasn't ended yet (so last night's 9 PM – 1 AM show still counts at 12:30 AM). */
export function notOverYet(date: string, cover: string, now = new Date()): boolean {
  const w = showWindow(date, cover);
  return !!w && venueNow(now) < w.end;
}
