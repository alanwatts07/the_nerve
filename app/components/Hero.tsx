import Image from "next/image";

// The storefront at night, with the copy and logo on the left so the venue shows on the right.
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
        className="hidden md:block object-cover object-[70%_45%] opacity-75"
      />
      <Image
        src="/photos/storefront-tall.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="md:hidden object-cover object-[45%_50%] opacity-50"
      />
      {/* Dark on the left behind the words, clearing to the right so the storefront shows. */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b md:bg-gradient-to-r from-black/85 via-black/55 md:via-black/45 to-black/30 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-b from-transparent to-[color:var(--color-ink)]" />
      <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] rounded-full bg-[color:var(--color-nerve)]/10 blur-[160px] pointer-events-none animate-pulse-slow" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-24 pb-20 text-center md:text-left">
        <div className="md:max-w-xl">
        <div className="flex justify-center md:justify-start mb-8">
          <Image
            src="/nerve.png"
            alt="The Nerve"
            width={480}
            height={480}
            priority
            className="animate-flicker w-[48vw] max-w-[240px] md:max-w-[260px] h-auto drop-shadow-[0_0_60px_rgba(255,31,61,0.6)]"
          />
        </div>

        <div className="flex items-center justify-center md:justify-start gap-3 mb-5">
          <span className="w-2 h-2 rounded-full bg-[color:var(--color-nerve)] animate-pulse-slow" />
          <span className="uppercase tracking-[0.18em] sm:tracking-[0.3em] text-[11px] sm:text-xs text-[color:var(--color-bone)]/80">
            103 Washington St · Haverhill, MA
          </span>
        </div>

        <p className="font-display text-4xl sm:text-6xl tracking-wide mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          Downtown Haverhill&apos;s <span className="neon-text">Stage.</span>
        </p>
        <p className="max-w-xl mx-auto md:mx-0 text-[color:var(--color-bone)]/85 mb-10 drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]">
          Open Thursday through Saturday. Karaoke Saturdays, live music
          Thursdays and Fridays, and we&apos;re booking bands now.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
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

        <div className="mt-14 grid grid-cols-3 gap-4 max-w-sm mx-auto md:mx-0">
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
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[color:var(--color-bone)]/50 text-xs uppercase tracking-[0.3em] animate-pulse-slow">
        Scroll ↓
      </div>
    </section>
  );
}
