import Image from "next/image";
import { getUpcomingShows, nextKaraokeTime, thisWeek, venue } from "@/lib/schedule";
import { LiveRow } from "./LiveRow";
import { VideoEmbed } from "./VideoEmbed";

const typeStyles: Record<string, string> = {
  "Live Band": "text-[color:var(--color-nerve)] border-[color:var(--color-nerve)]/50",
  Karaoke: "text-violet-300 border-violet-300/40",
  "DJ Set": "text-amber-300 border-amber-300/40",
  Special: "text-emerald-300 border-emerald-300/40",
};

/** How many upcoming events the calendar shows. */
const SHOW_COUNT = 6;

// Weekly nights on one side, the next few dated events on the other: one compact section.
export async function Schedule() {
  const [upcomingShows, karaokeTime] = await Promise.all([getUpcomingShows(), nextKaraokeTime()]);
  const nextShows = upcomingShows.slice(0, SHOW_COUNT);

  const eventsJsonLd = {
    "@context": "https://schema.org",
    "@graph": upcomingShows.map((show) => ({
      "@type": "Event",
      name: show.act,
      startDate: show.date,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "MusicVenue",
        name: venue.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: "103 Washington Street",
          addressLocality: "Haverhill",
          addressRegion: "MA",
          postalCode: "01832",
          addressCountry: "US",
        },
      },
      offers: {
        "@type": "Offer",
        price: show.cover.includes("No cover") ? "0" : "10",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      performer: { "@type": "PerformingGroup", name: show.act },
      ...(show.website ? { url: show.website } : {}),
    })),
  };

  return (
    <section id="calendar" className="relative py-20 sm:py-28">
      <span id="this-week" className="absolute -top-20" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-5 gap-12 lg:gap-14">
        <div className="lg:col-span-2">
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Every week
          </p>
          <h2 className="font-display text-5xl sm:text-6xl leading-none mb-8">
            Six Nights.
            <br />
            <span className="neon-text">One Stage.</span>
          </h2>
          <p className="-mt-3 mb-8 border-l-2 border-[color:var(--color-nerve)] pl-4 text-[color:var(--color-bone)]/80 leading-relaxed">
            <strong className="text-[color:var(--color-bone)]">Come early, stay a while.</strong> Grab a stool
            before the show starts; on music and karaoke nights the room fills up as the night goes on.
          </p>
          <ul className="space-y-3">
            {thisWeek.map((night) => (
              <li
                key={night.day}
                className="bg-[color:var(--color-charcoal)] border border-white/5 px-5 py-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-3xl">{night.day}</span>
                  <span className={`text-[10px] uppercase tracking-widest ${night.booking ? "text-[color:var(--color-nerve-hot)]" : "text-violet-300"}`}>
                    {night.feature}
                  </span>
                </div>
                <div className="font-semibold">{night.title}</div>
                <p className="text-sm text-[color:var(--color-bone)]/65 leading-relaxed mt-1">{night.blurb}</p>
                <p className="text-xs font-mono text-[color:var(--color-ash)] mt-2">
                  {night.day === "Saturday" && karaokeTime ? karaokeTime : night.time}
                </p>
              </li>
            ))}
          </ul>
          <a
            href="#private"
            className="mt-4 flex items-center justify-between gap-3 border border-[color:var(--color-nerve)]/50 bg-[color:var(--color-nerve)]/10 px-5 py-4 hover:bg-[color:var(--color-nerve)]/20 transition-colors"
          >
            <span>
              <span className="block font-semibold">Throwing a party?</span>
              <span className="text-sm text-[color:var(--color-bone)]/70">Book the bar for a private event, any night we&apos;re open.</span>
            </span>
            <span aria-hidden className="text-[color:var(--color-nerve)] text-xl">→</span>
          </a>
        </div>

        <div className="lg:col-span-3">
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Upcoming
          </p>
          <h2 className="font-display text-5xl sm:text-6xl leading-none mb-8">
            What&apos;s <span className="neon-text">Next.</span>
          </h2>
          <ol className="divide-y divide-white/5 border-y border-white/5">
            {nextShows.map((show) => {
              const websiteLabel = show.type === "Special" ? "Tickets" : "Website";
              return (
                <LiveRow
                  key={show.date + show.act}
                  date={show.date}
                  cover={show.cover}
                  className="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] gap-x-4 gap-y-2 items-center py-4 hover:bg-white/[0.02] transition-colors px-1 sm:px-3"
                >
                  <time
                    dateTime={show.date}
                    className="font-mono text-xs sm:text-sm text-[color:var(--color-ash)] w-20 sm:w-24"
                  >
                    {show.dateLabel}
                  </time>
                  <div className="min-w-0 flex items-center gap-4">
                    {show.logo && (
                      <Image
                        src={show.logo}
                        alt=""
                        width={40}
                        height={40}
                        className="shrink-0 h-10 w-10 rounded-md object-cover bg-black ring-1 ring-white/10"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-base sm:text-lg font-semibold truncate">
                        {show.act}
                      </div>
                      <div className="flex gap-3 items-center mt-1 flex-wrap">
                        <span
                          className={`inline-block text-[10px] uppercase tracking-widest px-2 py-0.5 border ${typeStyles[show.type]}`}
                        >
                          {show.type}
                        </span>
                        <span className="text-xs text-[color:var(--color-ash)]">
                          {show.cover}
                        </span>
                      </div>
                    </div>
                  </div>
                  {(show.website || show.instagram || show.facebook || show.event) && (
                    <div className="col-span-2 sm:col-span-1 flex gap-2 flex-wrap">
                      {show.website && (
                        <a
                          href={show.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 text-[color:var(--color-bone)] hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors"
                        >
                          {websiteLabel} <span aria-hidden>↗</span>
                        </a>
                      )}
{show.event && (
                        <a
                          href={show.event}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 text-[color:var(--color-bone)] hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors"
                        >
                          Facebook event <span aria-hidden>↗</span>
                        </a>
                      )}
{show.facebook && (
                        <a
                          href={show.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-white/15 text-[color:var(--color-bone)] hover:border-[color:var(--color-bone)] transition-colors"
                        >
                          Facebook <span aria-hidden>↗</span>
                        </a>
                      )}
                      {show.instagram && (
                        <a
                          href={show.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-white/15 text-[color:var(--color-bone)] hover:border-[color:var(--color-bone)] transition-colors"
                        >
                          Instagram <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                  {show.video && (
                    <details className="col-span-2 group/vid">
                      <summary className="cursor-pointer list-none inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 text-[color:var(--color-bone)] hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors">
                        <span className="group-open/vid:hidden">▶ Play the video</span><span className="hidden group-open/vid:inline">Hide the video</span>
                      </summary>
                      <VideoEmbed url={show.video} title={`${show.act} video`} />
                    </details>
                  )}
                </LiveRow>
              );
            })}
          </ol>
          <a
            href="/calendar"
            className="mt-5 flex items-center justify-between gap-3 border border-[color:var(--color-nerve)]/50 bg-[color:var(--color-nerve)]/10 px-5 py-4 hover:bg-[color:var(--color-nerve)]/20 transition-colors"
          >
            <span>
              <span className="block font-semibold">View full calendar</span>
              <span className="text-sm text-[color:var(--color-bone)]/70">Every band, DJ and karaoke night, month by month (plus who&apos;s already played).</span>
            </span>
            <span aria-hidden className="text-[color:var(--color-nerve)] text-xl">→</span>
          </a>
          <p className="mt-6 text-sm text-[color:var(--color-ash)]">
            Lineup updates weekly. Follow{" "}
            <a
              href={venue.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--color-bone)] underline underline-offset-4 decoration-[color:var(--color-nerve)]"
            >
              @thenervebar
            </a>{" "}
            for last-minute adds.
          </p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
    </section>
  );
}
