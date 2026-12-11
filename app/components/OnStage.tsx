import { pastActs } from "@/lib/schedule";

// Live music, in motion: a silent loop of The Hard Passes on The Nerve's stage, and who's played here.
export function OnStage() {
  return (
    <section id="live" className="relative py-24 sm:py-32 bg-[color:var(--color-ink)] overflow-hidden">
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="absolute -left-40 top-1/3 w-[36rem] h-[36rem] rounded-full bg-[color:var(--color-nerve)]/10 blur-[140px] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative mx-auto w-full max-w-[380px] neon-outline">
          <video
            src="/video/band.mp4"
            poster="/video/band-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="The Hard Passes playing on The Nerve's stage"
            className="block w-full aspect-[9/16] object-cover"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-2 bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-nerve)] animate-pulse-slow" />
            Live at The Nerve
          </span>
          <span className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em]">
            The Hard Passes
          </span>
        </div>

        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Live music
          </p>
          <h2 className="font-display text-5xl sm:text-7xl leading-none mb-8">
            Loud. Late.
            <br />
            <span className="neon-text">Packed.</span>
          </h2>
          <p className="text-lg leading-relaxed text-[color:var(--color-bone)]/80 mb-6">
            A real stage with real lights, sound and a floor that fills up.
            We&apos;re booking local and touring bands for Thursdays and
            Fridays right now.
          </p>
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--color-ash)] mb-3">
              Who&apos;s played here
            </p>
            <ul className="flex flex-wrap gap-2">
              {pastActs.map((a) => (
                <li key={a} className="border border-[color:var(--color-nerve)]/40 px-3 py-1.5 font-display text-xl tracking-wide">
                  {a}
                </li>
              ))}
              <li className="px-1 py-1.5 font-display text-xl tracking-wide text-[color:var(--color-ash)]">
                and more
              </li>
            </ul>
          </div>
          <p className="text-[color:var(--color-ash)] mb-10">
            In a band? Send us your music and the dates you want.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#play"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors"
            >
              Book a night <span aria-hidden>→</span>
            </a>
            <a
              href="#calendar"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 hover:border-[color:var(--color-nerve)] uppercase tracking-widest text-sm transition-colors"
            >
              Calendar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
