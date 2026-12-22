"use client";

import { Analytics } from "@vercel/analytics/next";

// Matt's own visits don't count: open the site once with ?me=1 on a device and it's never tracked there again
// (?me=0 turns tracking back on). That way any visit we see is the prospect, not us.
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        if (typeof window === "undefined") return event;
        const p = new URLSearchParams(window.location.search).get("me");
        if (p === "1") localStorage.setItem("wbm-me", "1");
        if (p === "0") localStorage.removeItem("wbm-me");
        return localStorage.getItem("wbm-me") ? null : event;
      }}
    />
  );
}
