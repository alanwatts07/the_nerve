export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[color:var(--color-charcoal)]">
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-2">
            <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
              About
            </p>
            <h2 className="font-display text-5xl sm:text-7xl leading-none">
              A bar with
              <br />
              <span className="neon-text">a pulse.</span>
            </h2>
          </div>
          <div className="md:col-span-3 space-y-6 text-lg leading-relaxed text-[color:var(--color-bone)]/80">
            <p>
              The Nerve is a live-music bar on Washington Street — the kind of
              room where the amps are louder than the TVs and the stage matters
              more than the menu. No kitchen, no gimmicks. Just a room built for
              the sound.
            </p>
            <p>
              We host Haverhill's open mic on Thursdays, local and touring bands
              on Fridays, and the loudest karaoke in the Merrimack Valley on
              Saturdays. Whether you're stepping on stage for the first time or
              the hundredth, we save you a spot at the mic.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
              <Stat n="3" label="Nights a week" />
              <Stat n="200+" label="Acts a year" />
              <Stat n="1" label="Washington St." />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl sm:text-5xl neon-text">{n}</div>
      <div className="text-xs uppercase tracking-widest text-[color:var(--color-ash)] mt-1">
        {label}
      </div>
    </div>
  );
}
