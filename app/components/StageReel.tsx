"use client";

import { useState } from "react";

// Silent clips from The Nerve's stage, played one after another.
const CLIPS = [
  { src: "/video/rotten-apple-1.mp4", poster: "/video/rotten-apple-1-poster.jpg", band: "Rotten Apple" },
  { src: "/video/rotten-apple-2.mp4", poster: "/video/rotten-apple-2-poster.jpg", band: "Rotten Apple" },
  { src: "/video/band.mp4", poster: "/video/band-poster.jpg", band: "The Hard Passes" },
];

export function StageReel() {
  const [i, setI] = useState(0);
  const clip = CLIPS[i];
  return (
    <div className="relative mx-auto w-full max-w-[380px] neon-outline">
      <video
        key={clip.src}
        src={clip.src}
        poster={clip.poster}
        autoPlay
        muted
        playsInline
        preload="metadata"
        onEnded={() => setI((n) => (n + 1) % CLIPS.length)}
        aria-label={`${clip.band} playing on The Nerve's stage`}
        className="block w-full aspect-[9/16] object-cover"
      />
      <span className="absolute top-3 left-3 inline-flex items-center gap-2 bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em]">
        <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-nerve)] animate-pulse-slow" />
        Live at The Nerve
      </span>
      <span className="absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em]">
        {clip.band}
      </span>
    </div>
  );
}
