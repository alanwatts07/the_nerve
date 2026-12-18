"use client";

import { useEffect, useState, type ReactNode } from "react";
import { isLive } from "@/lib/live";

/** A calendar row that lights up with a "Happening now" tag while the show is on. Re-checks every minute. */
export function LiveRow({ date, cover, className, children }: { date: string; cover: string; className: string; children: ReactNode }) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const check = () => setLive(isLive(date, cover));
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [date, cover]);

  return (
    <li
      className={`${className} relative ${live ? "live-row bg-[color:var(--color-nerve)]/10 ring-1 ring-inset ring-[color:var(--color-nerve)]/70" : ""}`}
    >
      {live && (
        <span className="absolute -top-2.5 right-2 sm:right-3 inline-flex items-center gap-1.5 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] shadow-[0_0_18px_rgba(255,31,61,0.7)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-ink)] animate-pulse" />
          Happening now
        </span>
      )}
      {children}
    </li>
  );
}
