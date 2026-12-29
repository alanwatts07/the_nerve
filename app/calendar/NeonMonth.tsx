"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Show } from "@/lib/schedule";
import { VideoEmbed } from "@/app/components/VideoEmbed";

const typeDot: Record<Show["type"], string> = {
  "Live Band": "bg-[color:var(--color-nerve)]",
  Karaoke: "bg-violet-300",
  "DJ Set": "bg-amber-300",
  Special: "bg-emerald-300",
};
const typeText: Record<Show["type"], string> = {
  "Live Band": "text-[color:var(--color-nerve)] border-[color:var(--color-nerve)]/50",
  Karaoke: "text-violet-300 border-violet-300/40",
  "DJ Set": "text-amber-300 border-amber-300/40",
  Special: "text-emerald-300 border-emerald-300/40",
};

function longDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(iso + "T00:00:00Z"),
  );
}

/** The month as a grid of neon cards. Show nights glow red underneath; tap one for the night's lineup and times. */
export function NeonMonth({
  cells,
  byDate,
  today,
}: {
  cells: Array<string | null>;
  byDate: Record<string, Show[]>;
  today: string;
}) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const openShows = open ? byDate[open] ?? [] : [];

  return (
    <>
      <div className="grid grid-cols-7 text-center font-display text-sm sm:text-lg tracking-widest text-[color:var(--color-ash)] mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-3 pb-4">
        {cells.map((iso, i) => {
          if (!iso) return <div key={i} />;
          const shows = byDate[iso] ?? [];
          const isToday = iso === today;
          const isPast = iso < today;
          const has = shows.length > 0;
          const band = shows.some((s) => s.type === "Live Band" || s.type === "Special");
          return (
            <button
              key={iso}
              type="button"
              disabled={!has}
              onClick={() => setOpen(iso)}
              aria-label={has ? `${longDate(iso)}: ${shows.map((s) => s.act).join(", ")}` : longDate(iso)}
              style={{ animationDelay: `${(i * 0.37) % 4}s` }}
              className={[
                "neon-day relative aspect-square sm:aspect-[4/3.4] rounded-md sm:rounded-lg border p-1 sm:p-2 flex flex-col items-center sm:items-start text-left transition-all duration-200",
                has
                  ? `neon-day--on border-[color:var(--color-nerve)]/40 bg-gradient-to-b from-[#1a0a0e] to-[#0d0709] cursor-pointer hover:-translate-y-1 hover:border-[color:var(--color-nerve)] ${band ? "neon-day--band" : ""}`
                  : "border-white/5 bg-white/[0.02] cursor-default",
                isPast ? "opacity-45" : "",
                isToday ? "ring-2 ring-[color:var(--color-nerve-hot)] ring-offset-2 ring-offset-[color:var(--color-ink)]" : "",
              ].join(" ")}
            >
              <span
                className={`font-display leading-none text-lg sm:text-3xl ${has ? "text-[color:var(--color-bone)]" : "text-white/25"}`}
              >
                {Number(iso.slice(8))}
              </span>
              <span className="flex gap-1 mt-auto sm:hidden">
                {shows.map((s) => (
                  <span key={s.act} className={`h-1.5 w-1.5 rounded-full ${typeDot[s.type]}`} />
                ))}
              </span>
              <span className="hidden sm:flex flex-col gap-1 mt-auto w-full">
                {shows.map((s) => (
                  <span key={s.act} className="flex items-start gap-1.5 text-[11px] leading-tight text-[color:var(--color-bone)]/85">
                    <span className={`mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full ${typeDot[s.type]}`} />
                    <span className="line-clamp-2">{s.act}</span>
                  </span>
                ))}
              </span>
              {isToday && (
                <span className="absolute top-1 right-1 sm:top-2 sm:right-2 text-[8px] sm:text-[10px] uppercase tracking-widest text-[color:var(--color-nerve-hot)]">
                  Today
                </span>
              )}
            </button>
          );
        })}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={longDate(open)}
        >
          <div
            className="neon-pop w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl border border-[color:var(--color-nerve)]/60 bg-[#0e0809] p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="uppercase tracking-[0.3em] text-[10px] text-[color:var(--color-nerve)]">
                  {open < today ? "Already played" : open === today ? "Tonight" : "Coming up"}
                </p>
                <h3 className="font-display text-4xl leading-none mt-1 neon-text">{longDate(open)}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="h-9 w-9 shrink-0 rounded-full border border-white/15 text-lg hover:border-[color:var(--color-bone)]"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <ul className="space-y-4">
              {openShows.map((s) => (
                <li key={s.act} className="border-t border-white/10 pt-4 flex gap-4">
                  {s.logo && (
                    <Image
                      src={s.logo}
                      alt=""
                      width={80}
                      height={80}
                      className="shrink-0 h-16 w-16 sm:h-20 sm:w-20 rounded-lg object-cover bg-black ring-1 ring-[color:var(--color-nerve)]/40 shadow-[0_6px_18px_-6px_rgba(255,31,61,0.6)]"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                  <div className="text-xl font-semibold">{s.act}</div>
                  <div className="flex flex-wrap items-center gap-3 mt-1.5">
                    <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 border ${typeText[s.type]}`}>{s.type}</span>
                    <span className="font-mono text-sm text-[color:var(--color-bone)]/80">{s.cover}</span>
                  </div>
                  {(s.website || s.instagram || s.facebook || s.event) && (
                    <div className="flex gap-2 mt-3">
                      {s.website && (
                        <a
                          href={s.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors"
                        >
                          {s.type === "Special" && open >= today ? "Tickets" : "Website"} ↗
                        </a>
                      )}
{s.event && (
                        <a
                          href={s.event}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-[color:var(--color-nerve)]/60 text-[color:var(--color-bone)] hover:bg-[color:var(--color-nerve)] hover:text-[color:var(--color-ink)] transition-colors"
                        >
                          Facebook event <span aria-hidden>↗</span>
                        </a>
                      )}
{s.facebook && (
                        <a
                          href={s.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-3 py-1.5 border border-white/15 text-[color:var(--color-bone)] hover:border-[color:var(--color-bone)] transition-colors"
                        >
                          Facebook <span aria-hidden>↗</span>
                        </a>
                      )}
                      {s.instagram && (
                        <a
                          href={s.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] uppercase tracking-widest px-3 py-1.5 border border-white/15 hover:border-[color:var(--color-bone)] transition-colors"
                        >
                          Instagram ↗
                        </a>
                      )}
                    </div>
                  )}
                  {s.video && <VideoEmbed url={s.video} title={`${s.act} video`} />}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[color:var(--color-ash)]">The Nerve · 103 Washington St, Haverhill</p>
          </div>
        </div>
      )}
    </>
  );
}
