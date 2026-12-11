import Image from "next/image";

// The storefront at night behind a dark wash, with the logo hung over it like a sign on two wires.
export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-black"
    >
      {/* The real storefront: wide shot on larger screens, upright shot on phones. */}
      <Image
        src="/photos/storefront-wide.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hidden md:block object-cover object-[50%_45%] opacity-45"
      />
      <Image
        src="/photos/storefront-tall.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="md:hidden object-cover object-[40%_50%] opacity-40"
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/70 via-black/35 to-[color:var(--color-ink)]" />
      <div className="absolute inset-0 pointer-events-none [background:radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] rounded-full bg-[color:var(--color-nerve)]/10 blur-[160px] pointer-events-none animate-pulse-slow" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 w-full pt-24 pb-20 text-center">
        {/* The hanging sign */}
        <div className="relative flex justify-center mb-10">
          <div className="sign-swing relative">
            <span aria-hidden className="absolute bottom-[92%] left-[22%] h-[60vh] w-px bg-gradient-to-t from-white/50 to-white/0" />
            <span aria-hidden className="absolute bottom-[92%] right-[22%] h-[60vh] w-px bg-gradient-to-t from-white/50 to-white/0" />
            <Image
              src="/nerve.png"
              alt="The Nerve"
              width={480}
              height={480}
              priority
              className="animate-flicker relative w-[58vw] max-w-[320px] sm:max-w-[380px] h-auto drop-shadow-[0_0_60px_rgba(255,31,61,0.6)]"
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="w-2 h-2 rounded-full bg-[color:var(--color-nerve)] animate-pulse-slow" />
          <span className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-bone)]/80">
            103 Washington St · Haverhill, MA
          </span>
        </div>

        <p className="font-display text-4xl sm:text-6xl tracking-wide mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Downtown Haverhill&apos;s <span className="neon-text">Stage.</span>
        </p>
        <p className="max-w-xl mx-auto text-[color:var(--color-bone)]/85 mb-10 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
          Open Thursday through Saturday. Karaoke every Saturday. Live music
          Thursdays and Fridays, and we&apos;re booking now.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#this-week"
            className="inline-flex items-center gap-2 px-7 py-4 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors shadow-[0_0_40px_rgba(255,31,61,0.45)]"
          >
            See This Week&apos;s Lineup
            <span aria-hidden>→</span>
          </a>
          <a
            href="#visit"
            className="inline-flex items-center gap-2 px-7 py-4 border border-white/25 bg-black/30 backdrop-blur-sm hover:border-[color:var(--color-nerve)] text-[color:var(--color-bone)] uppercase tracking-widest text-sm transition-colors"
          >
            Find Us
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 max-w-sm mx-auto">
          {[
            { label: "Thu", sub: "Booking now" },
            { label: "Fri", sub: "Live music" },
            { label: "Sat", sub: "Karaoke" },
          ].map((n) => (
            <div
              key={n.label}
              className="border-t border-[color:var(--color-nerve)]/50 pt-3"
            >
              <div className="font-display text-3xl">{n.label}</div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--color-bone)]/65">
                {n.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[color:var(--color-bone)]/50 text-xs uppercase tracking-[0.3em] animate-pulse-slow">
        Scroll ↓
      </div>
    </section>
  );
}
