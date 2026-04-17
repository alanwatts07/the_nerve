import { venue } from "@/lib/schedule";

export function Visit() {
  return (
    <section id="visit" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-12">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Visit
          </p>
          <h2 className="font-display text-5xl sm:text-7xl leading-none mb-8">
            Find <span className="neon-text">Us.</span>
          </h2>

          <address className="not-italic text-lg mb-8 leading-relaxed">
            {venue.address.split(",").map((part, i) => (
              <span key={i} className="block">
                {part.trim()}
              </span>
            ))}
          </address>

          <div className="space-y-4 mb-10">
            <a
              href={venue.phoneHref}
              className="flex items-center gap-3 text-[color:var(--color-bone)] hover:text-[color:var(--color-nerve-hot)] transition-colors"
            >
              <span className="text-[color:var(--color-nerve)]">📞</span>
              <span className="font-mono">{venue.phone}</span>
            </a>
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[color:var(--color-bone)] hover:text-[color:var(--color-nerve-hot)] transition-colors"
            >
              <span className="text-[color:var(--color-nerve)]">📍</span>
              Open in Google Maps
            </a>
            <a
              href={`mailto:${venue.email}`}
              className="flex items-center gap-3 text-[color:var(--color-bone)] hover:text-[color:var(--color-nerve-hot)] transition-colors"
            >
              <span className="text-[color:var(--color-nerve)]">✉</span>
              {venue.email}
            </a>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-3">
              Hours
            </h3>
            <dl className="divide-y divide-white/5 border-y border-white/5">
              {venue.hours.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between items-baseline gap-4 py-2.5 text-sm"
                >
                  <dt className="text-[color:var(--color-bone)]/80">{h.day}</dt>
                  <dd className="flex flex-col items-end">
                    <span
                      className={`font-mono ${
                        h.time === "Closed"
                          ? "text-[color:var(--color-ash)]"
                          : "text-[color:var(--color-bone)]"
                      }`}
                    >
                      {h.time}
                    </span>
                    {h.note && (
                      <span className="text-[10px] uppercase tracking-widest text-[color:var(--color-nerve)]/80 mt-0.5">
                        {h.note}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-[color:var(--color-ash)] mt-3">
              Bar hours only. 21+ after 9 PM. Wednesdays are low-key — no show,
              just drinks.
            </p>
          </div>
        </div>

        <div className="relative min-h-[420px] border border-white/10">
          <iframe
            title="Map to The Nerve"
            src="https://www.google.com/maps?q=101-103+Washington+Street+Haverhill+MA&output=embed"
            className="absolute inset-0 w-full h-full grayscale-[0.9] contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow: "inset 0 0 80px rgba(0,0,0,0.8)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
