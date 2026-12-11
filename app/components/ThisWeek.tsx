import { thisWeek } from "@/lib/schedule";

export function ThisWeek() {
  return (
    <section id="this-week" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
              This Week
            </p>
            <h2 className="font-display text-5xl sm:text-7xl leading-none">
              Three Nights.
              <br />
              <span className="neon-text">One Stage.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[color:var(--color-ash)]">
            Karaoke Saturdays. Thursdays and Fridays are open for bands and
            performers, and Saturdays can be too:{" "}
            <a href="#play" className="text-[color:var(--color-nerve-hot)] underline underline-offset-4">
              book a night
            </a>
            .
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {thisWeek.map((night, i) => (
            <article
              key={night.day}
              className="group relative bg-[color:var(--color-charcoal)] border border-white/5 p-8 hover:border-[color:var(--color-nerve)]/60 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 h-[2px] w-0 bg-[color:var(--color-nerve)] group-hover:w-full transition-[width] duration-500" />
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-display text-5xl">{night.day}</span>
                <span className="text-[color:var(--color-ash)] text-xs font-mono">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-[color:var(--color-nerve-hot)] transition-colors">
                {night.title}
              </h3>
              <p className="text-[color:var(--color-bone)]/70 mb-6 leading-relaxed">
                {night.blurb}
              </p>
              <dl className="space-y-2 text-sm border-t border-white/5 pt-5">
                <div className="flex gap-3">
                  <dt className="text-[color:var(--color-ash)] uppercase tracking-widest text-xs w-16 shrink-0 mt-0.5">
                    Time
                  </dt>
                  <dd className="text-[color:var(--color-bone)]">{night.time}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-[color:var(--color-ash)] uppercase tracking-widest text-xs w-16 shrink-0 mt-0.5">
                    Who
                  </dt>
                  <dd className="text-[color:var(--color-bone)]">{night.feature}</dd>
                </div>
              </dl>
              {night.booking && (
                <a
                  href="#play"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-[color:var(--color-nerve-hot)] hover:text-[color:var(--color-bone)] transition-colors"
                >
                  Play this night <span aria-hidden>→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
