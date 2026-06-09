import Image from "next/image";
import { getUpcomingShows, venue } from "@/lib/schedule";

const typeStyles: Record<string, string> = {
  "Live Band": "text-[color:var(--color-nerve)] border-[color:var(--color-nerve)]/50",
  "Open Mic": "text-amber-300 border-amber-300/40",
  Karaoke: "text-violet-300 border-violet-300/40",
  Special: "text-emerald-300 border-emerald-300/40",
};

export function Upcoming() {
  const upcomingShows = getUpcomingShows();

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
          streetAddress: "101-103 Washington Street",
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
    <section id="calendar" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Upcoming
          </p>
          <h2 className="font-display text-5xl sm:text-7xl leading-none">
            What's <span className="neon-text">Next.</span>
          </h2>
        </div>

        <ol className="divide-y divide-white/5 border-y border-white/5">
          {upcomingShows.map((show) => {
            const websiteLabel = show.type === "Special" ? "Tickets" : "Website";
            return (
              <li
                key={show.date + show.act}
                className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] gap-4 sm:gap-8 items-center py-5 hover:bg-white/[0.02] transition-colors px-2 sm:px-4"
              >
                <time
                  dateTime={show.date}
                  className="font-mono text-sm sm:text-base text-[color:var(--color-ash)] w-24 sm:w-32"
                >
                  {show.dateLabel}
                </time>
                <div className="min-w-0 flex items-center gap-4">
                  {show.logo && (
                    <Image
                      src={show.logo}
                      alt=""
                      width={48}
                      height={48}
                      className="shrink-0 h-12 w-12 rounded-md object-cover bg-black ring-1 ring-white/10"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-lg sm:text-xl font-semibold truncate">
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
                {(show.website || show.instagram) && (
                  <div className="flex gap-2 flex-wrap">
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
              </li>
            );
          })}
        </ol>

        <p className="mt-8 text-sm text-[color:var(--color-ash)]">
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
    </section>
  );
}
