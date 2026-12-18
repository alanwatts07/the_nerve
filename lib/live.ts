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
 * "8 PM – late" → until midnight. No end time listed → assume three hours. No time at all → never "live" (we don't guess).
 */
export function isLive(date: string, cover: string, now = new Date()): boolean {
  const t = times(cover);
  if (!t.length) return false;
  const [y, m, d] = date.split("-").map(Number);
  const day = Date.UTC(y, m - 1, d);
  const start = day + t[0] * 60_000;
  // "8 PM – late" / "– close" → on until midnight (Thursday close). Otherwise no end listed → assume three hours.
  const open = t.length === 1 && /late|close/i.test(cover);
  let end = t.length > 1 ? day + t[1] * 60_000 : open ? day + 24 * 3_600_000 : start + 3 * 3_600_000;
  if (end <= start) end += 24 * 3_600_000; // ends after midnight
  const n = venueNow(now);
  return n >= start && n < end;
}
