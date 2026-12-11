import Image from "next/image";
import { venue } from "@/lib/schedule";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-[color:var(--color-ink)] pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <Image
            src="/nerve.png"
            alt="The Nerve"
            width={56}
            height={56}
            className="mb-4"
          />
          <p className="text-sm text-[color:var(--color-ash)] max-w-xs">
            {venue.shortAddress}
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-3">
            Follow
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={venue.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[color:var(--color-nerve-hot)] transition-colors"
              >
                Instagram ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest text-[color:var(--color-ash)] mb-3">
            Reach Us
          </h4>
          <p className="text-sm text-[color:var(--color-bone)]/80 max-w-xs">
            DM us on Instagram for show updates, booking, and questions.
          </p>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between text-xs text-[color:var(--color-ash)]">
          <span>© {year} The Nerve. All rights reserved.</span>
          {/* Builder credit: who made this site, and where to get one. */}
          <a
            href="https://webbymatt.com/work"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-violet-400/25 bg-[#0c0919] px-3.5 py-2.5 no-underline transition-colors hover:border-violet-300/60 self-start sm:self-auto"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/webbymatt-mark.svg" alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
            <span className="min-w-0">
              <span className="block text-[10px] text-white/50">Site built by</span>
              <span className="block text-sm font-semibold leading-tight text-white">
                Web <span className="font-serif font-normal italic text-violet-300">by</span> Matt
              </span>
            </span>
            <span className="ml-2 shrink-0 rounded-full bg-violet-600 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors group-hover:bg-violet-500">
              Get one built →
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
