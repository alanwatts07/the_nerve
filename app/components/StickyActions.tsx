"use client";

import { useEffect, useState } from "react";

const DIRECTIONS = "https://www.google.com/maps/dir/?api=1&destination=103+Washington+Street+Haverhill+MA+01832";

// The things people come for, always one tap away once they scroll past the top:
// private events, bands to the sign-up form, everyone else to directions.
export function StickyActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed z-40 inset-x-0 bottom-0 md:inset-x-auto md:right-6 md:bottom-6 transition-all duration-300 ${
        show ? "translate-y-0 opacity-100" : "translate-y-full md:translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <div className="grid grid-cols-3 md:flex gap-px md:gap-3 bg-black/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-t border-white/10 md:border-0 p-2 md:p-0 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#private"
          className="flex items-center justify-center gap-1.5 px-2 sm:px-5 py-3.5 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-wider sm:tracking-widest text-[11px] sm:text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors shadow-[0_0_30px_rgba(255,31,61,0.45)]"
        >
          <span aria-hidden>🎉</span> <span className="sm:hidden">Parties</span><span className="hidden sm:inline">Book a party</span>
        </a>
        <a
          href="#play"
          className="flex items-center justify-center gap-1.5 px-2 sm:px-5 py-3.5 bg-[color:var(--color-charcoal)] border border-white/20 text-[color:var(--color-bone)] font-semibold uppercase tracking-wider sm:tracking-widest text-[11px] sm:text-sm hover:border-[color:var(--color-nerve)] transition-colors"
        >
          <span aria-hidden>🎸</span> Play here
        </a>
        <a
          href={DIRECTIONS}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 px-2 sm:px-5 py-3.5 bg-[color:var(--color-charcoal)] border border-white/20 text-[color:var(--color-bone)] font-semibold uppercase tracking-wider sm:tracking-widest text-[11px] sm:text-sm hover:border-[color:var(--color-nerve)] transition-colors"
        >
          <span aria-hidden>📍</span> Directions
        </a>
      </div>
    </div>
  );
}
