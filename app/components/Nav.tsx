"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { venue } from "@/lib/schedule";
import { LivePill, type PillShow } from "./LivePill";

const links = [
  { href: "#live", label: "Live" },
  { href: "#calendar", label: "This Week" },
  { href: "#about", label: "About" },
  { href: "#private", label: "Private Events" },
  { href: "#play", label: "Play Here" },
  { href: "#visit", label: "Visit" },
];

export function Nav({ live = [] }: { live?: PillShow[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-[color:var(--color-ink)]/80 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center group" aria-label="The Nerve home">
          <Image
            src="/nerve.png"
            alt="The Nerve"
            width={44}
            height={44}
            className="animate-flicker drop-shadow-[0_0_12px_rgba(255,31,61,0.5)]"
            priority
          />
        </a>

        <div className="flex flex-1 min-w-0 justify-center px-3 md:flex-none md:order-last md:px-0 md:ml-4">
          <LivePill shows={live} />
        </div>

        <ul className="hidden md:flex items-center gap-7 text-sm uppercase tracking-widest text-[color:var(--color-ash)]">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-[color:var(--color-bone)] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={venue.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center px-4 py-2 text-xs uppercase tracking-widest font-semibold text-[color:var(--color-bone)] border border-[color:var(--color-nerve)]/60 hover:neon-outline hover:text-[color:var(--color-nerve-hot)] transition-all"
        >
          @thenervebar
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-[color:var(--color-bone)] p-2 -mr-2"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-0.5 bg-current transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 bg-current transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 bg-current transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-[color:var(--color-ink)]/95 border-b border-white/5`}
      >
        <ul className="px-5 py-4 flex flex-col gap-3 text-sm uppercase tracking-widest">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-[color:var(--color-bone)]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={venue.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block py-2 text-[color:var(--color-nerve-hot)] font-semibold"
            >
              @thenervebar →
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
