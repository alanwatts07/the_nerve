"use client";

import { useState } from "react";
import { venue } from "@/lib/schedule";

type FormState = "idle" | "sending" | "sent" | "error";

export function Performers() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const data = new FormData(e.currentTarget);
    const payload = Object.fromEntries(data.entries());

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("sent");
      e.currentTarget.reset();
    } catch (err) {
      setState("error");
      setError("Something broke. Email us directly at " + venue.email);
    }
  }

  return (
    <section
      id="performers"
      className="relative py-24 sm:py-32 bg-[color:var(--color-charcoal)]"
    >
      <div className="absolute inset-x-0 top-0 divider-glow" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[color:var(--color-nerve)] mb-3">
            For Performers
          </p>
          <h2 className="font-display text-5xl sm:text-7xl leading-none mb-8">
            Want to play
            <br />
            <span className="neon-text">The Nerve?</span>
          </h2>
          <div className="space-y-5 text-[color:var(--color-bone)]/80 leading-relaxed">
            <p>
              We book Fridays year-round. If you've got a band, an EP, or just a
              tight live set — send it over. We listen to everything.
            </p>
            <p>
              For Thursday open mic: no booking needed. Show up, sign the list
              at 7, play two songs or ten minutes.
            </p>
            <div className="pt-4">
              <p className="text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-2">
                Booking email
              </p>
              <a
                href={`mailto:${venue.email}`}
                className="text-xl font-semibold hover:text-[color:var(--color-nerve-hot)] transition-colors"
              >
                {venue.email}
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-[color:var(--color-ink)] border border-white/5 p-7 space-y-5"
        >
          <Field label="Your name / band" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Link (IG, Spotify, Bandcamp)" name="link" />
          <Field
            label="Tell us about the set"
            name="message"
            textarea
            required
          />

          <button
            type="submit"
            disabled={state === "sending"}
            className="w-full px-6 py-4 bg-[color:var(--color-nerve)] text-[color:var(--color-ink)] font-semibold uppercase tracking-widest text-sm hover:bg-[color:var(--color-nerve-hot)] transition-colors disabled:opacity-50 shadow-[0_0_30px_rgba(255,31,61,0.4)]"
          >
            {state === "sending"
              ? "Sending…"
              : state === "sent"
                ? "Got it — we'll be in touch"
                : "Send Booking Inquiry"}
          </button>

          {state === "sent" && (
            <p className="text-sm text-emerald-300">
              Thanks — we read every submission.
            </p>
          )}
          {state === "error" && (
            <p className="text-sm text-[color:var(--color-nerve-hot)]">{error}</p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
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
  const base =
    "w-full bg-transparent border-b border-white/15 focus:border-[color:var(--color-nerve)] px-1 py-3 outline-none transition-colors placeholder:text-[color:var(--color-ash)]/60";
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-1">
        {label} {required && <span className="text-[color:var(--color-nerve)]">*</span>}
      </span>
      {textarea ? (
        <textarea name={name} required={required} rows={4} className={base} />
      ) : (
        <input name={name} type={type} required={required} className={base} />
      )}
    </label>
  );
}
