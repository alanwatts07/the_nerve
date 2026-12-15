"use client";

import { useState } from "react";
import { pastActs } from "@/lib/schedule";

type FormState = "idle" | "sending" | "sent" | "error";

// Band and performer sign-up: how the week's live nights get filled.
export function Performers() {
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
      const res = await fetch("/api/book", {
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
    <section id="play" className="relative py-24 sm:py-32 bg-[color:var(--color-charcoal)]">
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            Bands &amp; performers
          </p>
          <h2 className="font-display text-5xl sm:text-7xl leading-none mb-8">
            Play
            <br />
            <span className="neon-text">The Nerve.</span>
          </h2>
          <div className="space-y-5 text-[color:var(--color-bone)]/80 leading-relaxed">
            <p>
              We&apos;re booking now, any night we&apos;re open, Saturdays
              included (we can move karaoke for the right show). Bands, duos, solo
              acoustic, tribute acts, comedy: if you&apos;ve got a tight live
              set, send it over. We listen to everything.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                ["Stage, lights and sound", "A real stage with a PA, monitors and stage lighting."],
                ["Six nights a week", "Open every day but Monday. Weekends are the busiest; weeknights are great for acoustic sets and first gigs."],
                ["Bring your people", "Tell us roughly how many come out to see you."],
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
              Join {pastActs.slice(0, -1).join(", ")} and {pastActs[pastActs.length - 1]} on the list of bands
              who&apos;ve played here.
            </p>
            <p className="text-sm text-[color:var(--color-ash)]">
              Takes two minutes. We&apos;ll get back to you about dates.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="bg-[color:var(--color-ink)] border border-white/5 p-7 space-y-5">
          {/* Spam trap: people never see or fill this. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <Field label="Band / act name" name="act" required />
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" name="name" required />
            <Field label="Phone" name="phone" type="tel" />
          </div>
          <Field label="Email" name="email" type="email" required />
          <Field label="Where can we hear you? (Spotify, YouTube, IG…)" name="link" required />
          <div className="grid sm:grid-cols-2 gap-5">
            <Select label="What you play" name="kind" options={["Originals", "Covers", "Mix of both", "Tribute act", "Acoustic / solo", "Comedy", "Other"]} />
            <Select label="How many usually come out" name="draw" options={["Not sure yet", "Under 10", "10–25", "25–50", "50+"]} />
          </div>

          <fieldset>
            <legend className="block text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-2">Which nights work</legend>
            <div className="flex flex-wrap gap-2">
              {["Sunday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Any"].map((n) => (
                <label key={n} className="cursor-pointer">
                  <input type="checkbox" name="nights" value={n} className="peer sr-only" />
                  <span className="inline-block border border-white/15 px-4 py-2 text-sm peer-checked:border-[color:var(--color-nerve)] peer-checked:bg-[color:var(--color-nerve)]/15 peer-checked:text-[color:var(--color-bone)] peer-focus-visible:ring-2 peer-focus-visible:ring-[color:var(--color-nerve)] transition-colors">
                    {n}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field label="Dates you're free / anything else" name="message" textarea />

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full px-6 py-4 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors disabled:opacity-50 shadow-[0_0_30px_rgba(255,31,61,0.4)]"
          >
            {state === "sending" ? "Sending…" : "Send it"}
          </button>

          {state === "sent" && (
            <p className="text-sm text-emerald-300">Got it, thanks. We&apos;ll be in touch about dates.</p>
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

const inputBase =
  "w-full bg-transparent border-b border-white/15 focus:border-[color:var(--color-nerve)] px-1 py-3 outline-none transition-colors placeholder:text-[color:var(--color-ash)]/60";

function Label({ text, required }: { text: string; required?: boolean }) {
  return (
    <span className="block text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-1">
      {text} {required && <span className="text-[color:var(--color-nerve)]">*</span>}
    </span>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <Label text={label} required={required} />
      {textarea ? (
        <textarea name={name} required={required} rows={3} maxLength={2000} className={inputBase} />
      ) : (
        <input name={name} type={type} required={required} maxLength={300} className={inputBase} />
      )}
    </label>
  );
}

export function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <Label text={label} />
      <select name={name} className={`${inputBase} [&>option]:bg-[color:var(--color-ink)]`}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
