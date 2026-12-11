import { NextResponse } from "next/server";

// Band / performer sign-ups from the "Play The Nerve" form. Emailed through Resend.
//   RESEND_API_KEY      Resend key (send access)
//   BOOKING_TO_EMAIL    who gets the sign-ups (comma-separated for several)
//   BOOKING_FROM_EMAIL  a sender on a domain verified in Resend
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
    act: clean(body.act, 120),
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    link: clean(body.link, 500),
    kind: clean(body.kind, 60),
    draw: clean(body.draw, 60),
    nights: Array.isArray(body.nights) ? body.nights.map((n) => clean(n, 20)).filter(Boolean).join(", ") : "",
    message: clean(body.message, 2000),
  };
  if (!f.act || !f.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email) || !f.link) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  console.log("[booking sign-up]", f);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  const from = process.env.BOOKING_FROM_EMAIL;
  if (!key || !to || !from) {
    console.error("booking email not configured");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Act", f.act],
    ["Contact", f.name],
    ["Email", f.email],
    ["Phone", f.phone || "-"],
    ["Music", f.link],
    ["Plays", f.kind || "-"],
    ["Usually brings", f.draw || "-"],
    ["Nights", f.nights || "-"],
    ["Notes", f.message || "-"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">New act wants to play The Nerve</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows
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
      subject: `Play The Nerve: ${f.act}${f.nights ? ` (${f.nights})` : ""}`,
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
