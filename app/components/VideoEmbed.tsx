"use client";

import { useEffect, useState } from "react";

const W = 267;
const H = 476;

/**
 * A promo video played right on the page. Facebook reels use Facebook's own embed player (the reel must be public).
 * On phones Facebook serves its mobile player, which draws the video tiny in one corner, so phones get a big button
 * that opens the reel in the Facebook app instead (a better experience there anyway).
 */
export function VideoEmbed({ url, title }: { url: string; title: string }) {
  // 0 = not decided yet, 1 = embed (computers), 2 = phone: a button to the Facebook app instead
  const [mode, setMode] = useState(0);
  useEffect(() => setMode(window.matchMedia("(pointer: coarse)").matches ? 2 : 1), []);
  if (!/facebook\.com\//.test(url)) return null;
  const href = encodeURIComponent(url.endsWith("/") ? url : url + "/");
  const src = `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false&width=267&height=476&t=0`;
  if (mode === 2)
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full max-w-[267px] items-center justify-center gap-2 rounded-lg border border-[color:var(--color-nerve)] bg-[color:var(--color-nerve)]/10 px-4 py-4 text-sm font-semibold uppercase tracking-widest text-[color:var(--color-bone)] shadow-[0_0_24px_-6px_rgba(255,31,61,0.7)]"
      >
        ▶ Watch the video
      </a>
    );
  return (
    <div className="mt-4 w-[267px] h-[476px] overflow-hidden rounded-lg bg-black ring-1 ring-[color:var(--color-nerve)]/40 shadow-[0_10px_30px_-10px_rgba(255,31,61,0.6)]">
      {mode === 1 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          width={W}
          height={H}
          className="block border-0"
          scrolling="no"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  );
}
