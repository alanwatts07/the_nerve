"use client";

import { Analytics } from "@vercel/analytics/next";

// Matt's own visits don't count: open the site once with ?me=1 on a device and it's never tracked there again
// (?me=0 turns tracking back on). That way any visit we see is the prospect, not us.
// Poster scans: Vercel can't show utm tags without the Plus add-on, but it shows the page path. So a visit from a printed poster's QR
// (utm_source=poster&utm_campaign=hell-on-heels) is reported as /from-poster-hell-on-heels/calendar.
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        if (typeof window === "undefined") return event;
        const q = new URLSearchParams(window.location.search);
        const p = q.get("me");
        if (p === "1") localStorage.setItem("wbm-me", "1");
        if (p === "0") localStorage.removeItem("wbm-me");
        if (localStorage.getItem("wbm-me")) return null;
        if (q.get("utm_source") === "poster") {
          const u = new URL(event.url);
          const tag = (q.get("utm_campaign") || "poster").replace(/[^a-z0-9-]/gi, "").toLowerCase();
          u.pathname = `/from-poster-${tag}${u.pathname === "/" ? "" : u.pathname}`;
          return { ...event, url: u.toString() };
        }
        return event;
      }}
    />
  );
}
