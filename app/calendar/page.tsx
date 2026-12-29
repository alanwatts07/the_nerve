import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CALENDAR_FIRST_MONTH,
  CALENDAR_MONTHS_AHEAD,
  getMonthShows,
  todayLocalISO,
  venue,
  type Show,
} from "@/lib/schedule";
import { Footer } from "../components/Footer";
import { NeonMonth } from "./NeonMonth";

export const metadata: Metadata = {
  title: "Full Calendar | The Nerve, Haverhill MA",
  description:
    "Every band, DJ and karaoke night at The Nerve, 103 Washington St in downtown Haverhill. Month by month, coming up and already played.",
  alternates: { canonical: "https://thenervehaverhill.com/calendar" },
};

// Re-render every 15 minutes so the karaoke feed and "today" stay current.
export const revalidate = 900;

const typeDot: Record<Show["type"], string> = {
  "Live Band": "bg-[color:var(--color-nerve)]",
  Karaoke: "bg-violet-300",
  "DJ Set": "bg-amber-300",
  Special: "bg-emerald-300",
};
const typeText: Record<Show["type"], string> = {
  "Live Band": "text-[color:var(--color-nerve)] border-[color:var(--color-nerve)]/50",
  Karaoke: "text-violet-300 border-violet-300/40",
  "DJ Set": "text-amber-300 border-amber-300/40",
  Special: "text-emerald-300 border-emerald-300/40",
};

function addMonths(month: string, n: number): string {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return d.toISOString().slice(0, 7);
}

function monthName(month: string): string {
  const [y, m] = month.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, 1)),
  );
}

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const today = todayLocalISO();
  const thisMonth = today.slice(0, 7);
  const lastMonth = addMonths(thisMonth, CALENDAR_MONTHS_AHEAD);
  const { m } = await searchParams;
  let month = m && /^\d{4}-\d{2}$/.test(m) ? m : thisMonth;
  if (month < CALENDAR_FIRST_MONTH) month = CALENDAR_FIRST_MONTH;
  if (month > lastMonth) month = lastMonth;

  const shows = await getMonthShows(month);
  const byDate = new Map<string, Show[]>();
  for (const s of shows) byDate.set(s.date, [...(byDate.get(s.date) ?? []), s]);

  const [y, mo] = month.split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const cells: Array<string | null> = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
  while (cells.length % 7) cells.push(null);

  const prev = month > CALENDAR_FIRST_MONTH ? addMonths(month, -1) : null;
  const next = month < lastMonth ? addMonths(month, 1) : null;
  const upcoming = shows.filter((s) => s.date >= today);
  const played = shows.filter((s) => s.date < today).reverse();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[color:var(--color-ink)]/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="The Nerve home">
            <Image src="/nerve.png" alt="" width={36} height={36} />
            <span className="font-display text-2xl">The Nerve</span>
          </Link>
          <Link href="/#calendar" className="text-sm text-[color:var(--color-ash)] hover:text-[color:var(--color-bone)]">
            ← Back to the site
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">Full calendar</p>
        <h1 className="font-display text-5xl sm:text-6xl leading-none mb-3">
          Every <span className="neon-text">Night.</span>
        </h1>
        <p className="text-[color:var(--color-bone)]/70 mb-10 max-w-xl">
          Bands, DJs and karaoke at {venue.shortAddress}. Tap a lit-up night for the lineup and times; flip back a month to see
          who&apos;s already played.
        </p>

        <div className="flex items-center justify-between gap-4 mb-4">
          {prev ? (
            <Link href={`/calendar?m=${prev}`} className="px-4 py-2 border border-white/15 hover:border-[color:var(--color-bone)] text-sm" scroll={false}>
              ← <span className="hidden sm:inline">{monthName(prev).split(" ")[0]}</span>
            </Link>
          ) : (
            <span className="px-4 py-2 text-sm opacity-0">←</span>
          )}
          <h2 className="font-display text-3xl sm:text-4xl text-center">{monthName(month)}</h2>
          {next ? (
            <Link href={`/calendar?m=${next}`} className="px-4 py-2 border border-white/15 hover:border-[color:var(--color-bone)] text-sm" scroll={false}>
              <span className="hidden sm:inline">{monthName(next).split(" ")[0]}</span> →
            </Link>
          ) : (
            <span className="px-4 py-2 text-sm opacity-0">→</span>
          )}
        </div>
        {month !== thisMonth && (
          <p className="text-center mb-4">
            <Link href="/calendar" className="text-xs uppercase tracking-widest text-[color:var(--color-nerve)]" scroll={false}>
              Jump to this month
            </Link>
          </p>
        )}

        <NeonMonth cells={cells} byDate={Object.fromEntries(byDate)} today={today} />

        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-[color:var(--color-ash)]">
          {(Object.keys(typeDot) as Show["type"][]).map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${typeDot[t]}`} /> {t}
            </span>
          ))}
        </div>

        {upcoming.length > 0 && <ShowList title={month === thisMonth ? "Coming up this month" : `Coming up in ${monthName(month).split(" ")[0]}`} shows={upcoming} />}
        {played.length > 0 && <ShowList title="Already played" shows={played} past />}
        {shows.length === 0 && (
          <p className="mt-12 text-[color:var(--color-ash)]">Nothing on the calendar for this month yet. Check back soon.</p>
        )}

        <p className="mt-12 text-sm text-[color:var(--color-ash)]">
          Lineup updates weekly. Want to play here?{" "}
          <Link href="/#play" className="text-[color:var(--color-bone)] underline underline-offset-4 decoration-[color:var(--color-nerve)]">
            Get in touch
          </Link>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}

function ShowList({ title, shows, past }: { title: string; shows: Show[]; past?: boolean }) {
  return (
    <section className="mt-12">
      <h3 className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">{title}</h3>
      <ol className="divide-y divide-white/5 border-y border-white/5">
        {shows.map((s) => (
          <li
            key={s.date + s.act}
            id={`d-${s.date}`}
            className={`scroll-mt-24 grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] gap-x-4 gap-y-2 items-center py-4 px-1 sm:px-3 target:bg-[color:var(--color-nerve)]/10 ${past ? "opacity-70" : ""}`}
          >
            <time dateTime={s.date} className="font-mono text-xs sm:text-sm text-[color:var(--color-ash)] w-20 sm:w-24">
              {s.dateLabel}
            </time>
            <div className="min-w-0 flex items-center gap-4">
              {s.logo && (
                <Image src={s.logo} alt="" width={40} height={40} className="shrink-0 h-10 w-10 rounded-md object-cover bg-black ring-1 ring-white/10" />
              )}
              <div className="min-w-0">
                <div className="text-base sm:text-lg font-semibold">{s.act}</div>
                <div className="flex gap-3 items-center mt-1 flex-wrap">
                  <span className={`inline-block text-[10px] uppercase tracking-widest px-2 py-0.5 border ${typeText[s.type]}`}>{s.type}</span>
                  <span className="text-xs text-[color:var(--color-ash)]">{s.cover}</span>
                </div>
              </div>
            </div>
            {(s.website || s.instagram || s.facebook || s.event) && (
              <div className="col-span-2 sm:col-span-1 flex gap-2 flex-wrap">
                {s.website && (
                  <a href={s.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors">
                    {s.type === "Special" && !past ? "Tickets" : "Website"} <span aria-hidden>↗</span>
                  </a>
                )}
{s.event && (
                        <a
                          href={s.event}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 text-[color:var(--color-bone)] hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors"
                        >
                          Facebook event <span aria-hidden>↗</span>
                        </a>
                      )}
{s.facebook && (
                        <a
                          href={s.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-white/15 text-[color:var(--color-bone)] hover:border-[color:var(--color-bone)] transition-colors"
                        >
                          Facebook <span aria-hidden>↗</span>
                        </a>
                      )}
                      {s.instagram && (
                  <a href={s.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-white/15 hover:border-[color:var(--color-bone)] transition-colors">
                    Instagram <span aria-hidden>↗</span>
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
