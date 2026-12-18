import { pastActs } from "@/lib/schedule";
import { StageReel } from "./StageReel";

// Live music, in motion: silent clips of bands on The Nerve's stage (Rotten Apple, The Hard Passes), and who's played here.
export function OnStage() {
  return (
    <section id="live" className="relative py-16 sm:py-24 bg-[color:var(--color-ink)] overflow-hidden">
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="absolute -left-40 top-1/3 w-[36rem] h-[36rem] rounded-full bg-[color:var(--color-nerve)]/10 blur-[140px] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <StageReel />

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
            We&apos;re booking local and touring bands now, any night
            we&apos;re open.
          </p>
          <div className="mb-6">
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
          <p className="text-[color:var(--color-ash)]">
            In a band? Send us your music and the dates you want.
          </p>
        </div>
      </div>
    </section>
  );
}
