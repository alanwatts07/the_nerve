"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { isLive, notOverYet } from "@/lib/live";

export type NextUpShow = { act: string; date: string; dateLabel: string; cover: string; type: string; logo?: string };

/** Today in Haverhill as YYYY-MM-DD, whatever the visitor's time zone. */
function venueToday(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(d);
}

/**
 * The next thing on the calendar, in a see-through glass box over the hero photo. Hidden while a show is on (the top-bar pill covers that).
 * Phones: a slim bar across the top of the photo. Bigger screens: a card on the right, over the bar.
 */
export function NextUp({ shows, variant }: { shows: NextUpShow[]; variant: "bar" | "card" }) {
  const [state, setState] = useState<{ show: NextUpShow; when: string; live: boolean } | null>(null);

  useEffect(() => {
    const pick = () => {
      const today = venueToday();
      const tomorrow = venueToday(1);
      const live = shows.find((s) => isLive(s.date, s.cover));
      // While a show is on, the "Happening now" pill in the top bar says it; this box steps aside.
      if (live) return setState(null);
      const next = shows.find((s) => (s.date === today ? notOverYet(s.date, s.cover) || !/\d\s*(AM|PM)/i.test(s.cover) : s.date > today));
      if (!next) return setState(null);
      const when = next.date === today ? "Tonight" : next.date === tomorrow ? "Tomorrow" : next.dateLabel;
      setState({ show: next, when, live: false });
    };
    pick();
    const id = setInterval(pick, 60_000);
    return () => clearInterval(id);
  }, [shows]);

  if (!state) return null;
  const { show, when, live } = state;
  const time = show.cover.split("·").pop()?.trim() ?? "";
  const cover = show.cover.includes("·") ? show.cover.split("·")[0].trim() : "";

  if (variant === "bar")
    return (
      <a
        href="#calendar"
        className="flex items-center gap-3 rounded-xl border border-white/15 bg-black/45 backdrop-blur-md px-3 py-2 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.9)]"
      >
        <span className={`w-2 h-2 shrink-0 rounded-full bg-[color:var(--color-nerve)] ${live ? "animate-pulse" : ""}`} />
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-[color:var(--color-nerve-hot)]">
          {live ? "On now" : "Next up"}
        </span>
        <span className="min-w-0 flex-1 text-sm font-semibold leading-tight text-white line-clamp-2">{show.act}</span>
        <span className="shrink-0 text-[11px] uppercase tracking-wider text-[color:var(--color-bone)]/75">{live ? "" : when}</span>
      </a>
    );

  return (
    <a
      href="#calendar"
      className="group block w-80 rounded-2xl border border-white/15 bg-black/40 backdrop-blur-md p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] hover:border-[color:var(--color-nerve)]/70 transition-colors"
    >
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[color:var(--color-nerve-hot)]">
        <span className={`w-2 h-2 rounded-full bg-[color:var(--color-nerve)] ${live ? "animate-pulse" : ""}`} />
        {live ? "On now" : "Next up"}
        <span className="ml-auto text-[color:var(--color-bone)]/70 tracking-[0.15em]">{when}</span>
      </div>
      <div className="mt-4 flex items-center gap-4">
        {show.logo && (
          <Image src={show.logo} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-lg object-cover ring-1 ring-white/15" />
        )}
        <div className="min-w-0">
          <div className="font-display text-3xl leading-none tracking-wide text-white">{show.act}</div>
          <div className="mt-1.5 text-xs uppercase tracking-widest text-[color:var(--color-bone)]/70">
            {show.type}
            {time && <> · {time}</>}
          </div>
        </div>
      </div>
      {cover && <div className="mt-3 text-xs text-[color:var(--color-bone)]/60">{cover}</div>}
      <div className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-bone)]/60 group-hover:text-[color:var(--color-nerve-hot)] transition-colors">
        Full calendar →
      </div>
    </a>
  );
}
