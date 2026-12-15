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
              We&apos;re open six nights a week, every day but Monday. Saturday
              is the big night: usually the loudest karaoke in the Merrimack
              Valley, and a band when the right act comes through. Live music
              fills the rest of the week as we book it, and the quieter nights
              are made for hanging out or booking the whole bar for your own
              party. Whether you&apos;re stepping on stage for the first time or
              the hundredth, there&apos;s a spot for you.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
              <Stat n="6" label="Days a week" />
              <Stat n="Any" label="Night for private events" />
              <Stat n="103" label="Washington St., Haverhill" />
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
