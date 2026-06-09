import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-black"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] rounded-full bg-[color:var(--color-nerve)]/10 blur-[160px] pointer-events-none animate-pulse-slow" />
      <div className="absolute inset-0 pointer-events-none [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.9)_100%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 w-full pt-28 pb-20 text-center">
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="w-2 h-2 rounded-full bg-[color:var(--color-nerve)] animate-pulse-slow" />
          <span className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-bone)]/70">
            Live · Haverhill, MA
          </span>
        </div>

        <div className="flex justify-center mb-12">
          <Image
            src="/nerve.png"
            alt="The Nerve"
            width={480}
            height={480}
            priority
            className="animate-flicker w-[62vw] max-w-[380px] sm:max-w-[460px] h-auto drop-shadow-[0_0_60px_rgba(255,31,61,0.55)]"
          />
        </div>

        <p className="font-display text-3xl sm:text-5xl tracking-wide mb-3">
          Downtown Haverhill's <span className="neon-text">Stage.</span>
        </p>
        <p className="max-w-xl mx-auto text-[color:var(--color-bone)]/75 mb-10">
          Open Wednesday through Saturday. Open mic Thursdays, live bands
          Fridays, karaoke Saturdays.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#this-week"
            className="inline-flex items-center gap-2 px-7 py-4 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors shadow-[0_0_40px_rgba(255,31,61,0.45)]"
          >
            See This Week's Lineup
            <span aria-hidden>→</span>
          </a>
          <a
            href="#visit"
            className="inline-flex items-center gap-2 px-7 py-4 border border-white/20 hover:border-[color:var(--color-nerve)] text-[color:var(--color-bone)] uppercase tracking-widest text-sm transition-colors"
          >
            Find Us
          </a>
        </div>

        <div className="mt-20 grid grid-cols-4 gap-4 max-w-md mx-auto">
          {[
            { label: "Wed", sub: "Bar Night" },
            { label: "Thu", sub: "Open Mic" },
            { label: "Fri", sub: "Live Bands" },
            { label: "Sat", sub: "Karaoke" },
          ].map((n) => (
            <div
              key={n.label}
              className="border-t border-[color:var(--color-nerve)]/50 pt-3"
            >
              <div className="font-display text-3xl">{n.label}</div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--color-bone)]/60">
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
