import { NextResponse } from "next/server";

// Private event requests from the "Your Party. Our Bar." form. Emailed through Resend, using the same
// settings as the band sign-up form (app/api/book):
//   RESEND_API_KEY, BOOKING_TO_EMAIL, BOOKING_FROM_EMAIL
const clean = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  // Spam trap: a real person never fills the hidden "website" field. Pretend it worked.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const f = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    occasion: clean(body.occasion, 60),
    guests: clean(body.guests, 40),
    date: clean(body.date, 20),
    nights: Array.isArray(body.nights) ? body.nights.map((n) => clean(n, 20)).filter(Boolean).join(", ") : "",
    message: clean(body.message, 2000),
  };
  if (!f.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  console.log("[private event request]", f);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  const from = process.env.BOOKING_FROM_EMAIL;
  if (!key || !to || !from) {
    console.error("private event email not configured");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const prettyDate = /^\d{4}-\d{2}-\d{2}$/.test(f.date)
    ? new Date(`${f.date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    : f.date;

  const rows: [string, string][] = [
    ["Name", f.name],
    ["Email", f.email],
    ["Phone", f.phone || "-"],
    ["Occasion", f.occasion || "-"],
    ["Guests", f.guests || "-"],
    ["Date", prettyDate || "-"],
    ["Nights", f.nights || "-"],
    ["Notes", f.message || "-"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">Private event request for The Nerve</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table><p style="font-family:sans-serif;color:#888;font-size:13px">Reply to this email to answer ${esc(f.name)} directly.</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: f.email,
      subject: `Private event: ${f.occasion || "Party"}${prettyDate ? ` on ${prettyDate}` : ""}${f.guests && f.guests !== "Not sure yet" ? ` (${f.guests})` : ""}`,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("resend failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Send failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
