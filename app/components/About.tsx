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
              The Nerve is a bar on Washington Street in downtown Haverhill with
              a real stage at the back. We don&apos;t serve food; we do drinks,
              music and a good crowd.
            </p>
            <p>
              Saturday is the big night: karaoke most weeks, and a band when
              we&apos;ve got one booked. Thursdays have a DJ, and we&apos;re
              working on more bands and DJs for Fridays. Sundays, Tuesdays and
              Wednesdays are quieter; come hang out, or book the whole bar for
              your party.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
              <Stat n="Tue–Sun" label="Open" />
              <Stat n="Sat" label="Karaoke or a band" />
              <Stat n="Thu" label="DJ night" />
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
