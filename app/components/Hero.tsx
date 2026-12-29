import Image from "next/image";
import { NextUp, type NextUpShow } from "./NextUp";

// The bar lit up inside, with the copy and logo on the left so the bar shows on the right.
export function Hero({ shows }: { shows: NextUpShow[] }) {
  return (
    <section
      id="top"
      className="relative md:min-h-[100svh] flex flex-col md:flex-row md:items-center overflow-hidden bg-black"
    >
      {/* Phones: the bar as a banner strip across the top, the logo just under it. */}
      <div className="md:hidden relative w-full aspect-[4/3] mt-14">
        <Image
          src="/photos/bar-hero.webp"
          alt="The bar at The Nerve, lit up with green stools down the length of it"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_62%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
        <div className="absolute inset-x-3 top-3 z-10">
          <NextUp shows={shows} variant="bar" />
        </div>
      </div>

      {/* Larger screens: the bar fills the background. */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[58%]">
        <Image
          src="/photos/bar-hero.webp"
          alt=""
          fill
          priority
          sizes="58vw"
          className="object-cover object-[50%_55%] opacity-85"
        />
        {/* The photo fades into the black on the left, behind the words. */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-black/30 to-transparent" />
      </div>
      <div className="hidden md:block absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-b from-transparent to-[color:var(--color-ink)]" />
      <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] rounded-full bg-[color:var(--color-nerve)]/10 blur-[160px] pointer-events-none animate-pulse-slow" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full -mt-24 md:mt-0 pt-0 md:pt-24 pb-16 md:pb-20 text-center md:text-left">
        <div className="md:max-w-xl">
        <div className="flex justify-center md:justify-start mb-6 md:mb-8">
          <Image
            src="/nerve.png"
            alt="The Nerve"
            width={480}
            height={480}
            priority
            className="animate-flicker w-[40vw] max-w-[180px] md:max-w-[260px] h-auto drop-shadow-[0_0_60px_rgba(255,31,61,0.6)]"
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
          Open six nights a week, Tuesday to Sunday. Live bands, karaoke,
          and the whole bar available for your private event.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a
            href="#calendar"
            className="inline-flex items-center gap-2 px-7 py-4 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors shadow-[0_0_40px_rgba(255,31,61,0.45)]"
          >
            See This Week&apos;s Lineup
            <span aria-hidden>→</span>
          </a>
          <a
            href="#private"
            className="inline-flex items-center gap-2 px-7 py-4 border border-white/25 bg-black/30 backdrop-blur-sm hover:border-[color:var(--color-nerve)] text-[color:var(--color-bone)] uppercase tracking-widest text-sm transition-colors"
          >
            Book a Private Event
          </a>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-4 max-w-sm mx-auto md:mx-0">
          {[
            { label: "Tue–Sun", sub: "Hours & directions", href: "#visit" },
            { label: "Live", sub: "Bands & karaoke", href: "#calendar" },
            { label: "Parties", sub: "Book the bar", href: "#private" },
          ].map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="border-t border-[color:var(--color-nerve)]/50 pt-3 hover:border-[color:var(--color-nerve)] transition-colors"
            >
              <div className="font-display text-3xl">{n.label}</div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--color-bone)]/65">
                {n.sub}
              </div>
            </a>
          ))}
        </div>
        </div>
      </div>

      <div className="hidden md:block absolute right-8 lg:right-12 top-[50svh] z-20">
        <NextUp shows={shows} variant="card" />
      </div>

      <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 text-[color:var(--color-bone)]/50 text-xs uppercase tracking-[0.3em] animate-pulse-slow">
        Scroll ↓
      </div>
    </section>
  );
}
