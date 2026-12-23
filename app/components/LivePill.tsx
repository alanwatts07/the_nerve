"use client";

import { useEffect, useState } from "react";
import { isLive } from "@/lib/live";

export type PillShow = { act: string; date: string; cover: string };

/** "Happening now" pill in the top bar while a scheduled show is on (same rule as the calendar's live row). */
export function LivePill({ shows }: { shows: PillShow[] }) {
  const [live, setLive] = useState<PillShow | null>(null);

  useEffect(() => {
    const check = () => setLive(shows.find((s) => isLive(s.date, s.cover)) ?? null);
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [shows]);

  if (!live) return null;
  return (
    <a
      href="#calendar"
      aria-label={`Happening now: ${live.act}`}
      className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-full border border-[color:var(--color-nerve)]/70 bg-black/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[color:var(--color-bone)] shadow-[0_0_14px_var(--color-nerve-glow)] hover:text-[color:var(--color-nerve-hot)] transition-colors"
    >
      <span className="w-2 h-2 shrink-0 rounded-full bg-[color:var(--color-nerve)] animate-pulse" />
      <span className="shrink-0 text-[color:var(--color-nerve-hot)]">Now</span>
      <span className="truncate normal-case tracking-normal text-xs">{live.act}</span>
    </a>
  );
}
