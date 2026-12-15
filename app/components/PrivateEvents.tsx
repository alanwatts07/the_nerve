"use client";

import { useState } from "react";
import { Field, Select } from "./Performers";

type FormState = "idle" | "sending" | "sent" | "error";

const OCCASIONS = ["Birthday", "Holiday party", "Work / team night", "Fundraiser", "Engagement or shower", "Reunion", "Other"];
const NIGHTS = ["Sunday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Flexible"];

// Private events: book the bar for a party, any night it's open. Requests are emailed through Resend.
export function PrivateEvents() {
  const [state, setState] = useState<FormState>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const data = new FormData(form);
    const payload: Record<string, string | string[]> = {};
    for (const [k, v] of data.entries()) {
      const val = String(v);
      if (k === "nights") payload.nights = [...((payload.nights as string[]) ?? []), val];
      else payload[k] = val;
    }
    try {
      const res = await fetch("/api/private-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <section id="private" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Private events
          </p>
          <h2 className="font-display text-5xl sm:text-7xl leading-none mb-8">
            Your Party.
            <br />
            <span className="neon-text">Our Bar.</span>
          </h2>
          <div className="space-y-5 text-[color:var(--color-bone)]/80 leading-relaxed">
            <p>
              Book The Nerve for your birthday, holiday party, work night,
              fundraiser or reunion, any night we&apos;re open. Sundays, Tuesdays
              and Wednesdays are the easiest to get, and we&apos;ll work with you
              on weekends too.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                ["Any night we're open", "Sunday through Saturday, closed Mondays."],
                ["A real stage and sound", "Stage, PA and lights, plus the photo booth. Bring a band, a DJ or a playlist."],
                ["Karaoke for your crowd", "Ask about a private karaoke night with the host who runs our Saturdays."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[color:var(--color-nerve)]" />
                  <span>
                    <span className="block font-semibold text-[color:var(--color-bone)]">{t}</span>
                    <span className="text-sm text-[color:var(--color-ash)]">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-[color:var(--color-ash)] pt-2">
              Tell us the basics and we&apos;ll get back to you with what&apos;s
              open and what it costs. No commitment.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-[color:var(--color-charcoal)] border border-white/5 p-7 space-y-5">
          {/* Spam trap: people never see or fill this. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" name="name" required />
            <Field label="Phone" name="phone" type="tel" />
          </div>
          <Field label="Email" name="email" type="email" required />
          <div className="grid sm:grid-cols-2 gap-5">
            <Select label="What's the occasion" name="occasion" options={OCCASIONS} />
            <Select label="About how many people" name="guests" options={["Not sure yet", "Under 20", "20–40", "40–75", "75+"]} />
          </div>
          <Field label="Date you have in mind" name="date" type="date" />

          <fieldset>
            <legend className="block text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-2">Nights that work</legend>
            <div className="flex flex-wrap gap-2">
              {NIGHTS.map((n) => (
                <label key={n} className="cursor-pointer">
                  <input type="checkbox" name="nights" value={n} className="peer sr-only" />
                  <span className="inline-block border border-white/15 px-4 py-2 text-sm peer-checked:border-[color:var(--color-nerve)] peer-checked:bg-[color:var(--color-nerve)]/15 peer-checked:text-[color:var(--color-bone)] peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--color-nerve)] transition-colors">
                    {n}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field label="Anything else? (karaoke, a band, time of day…)" name="message" textarea />

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full px-6 py-4 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors disabled:opacity-50 shadow-[0_0_30px_rgba(255,31,61,0.4)]"
          >
            {state === "sending" ? "Sending…" : "Request a date"}
          </button>

          {state === "sent" && (
            <p className="text-sm text-emerald-300">Got it, thanks. We&apos;ll get back to you about your date.</p>
          )}
          {state === "error" && (
            <p className="text-sm text-[color:var(--color-nerve-hot)]">
              That didn&apos;t send. Try again, or message us on Instagram @thenervebar.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
