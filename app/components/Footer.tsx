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
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row gap-3 justify-between text-xs text-[color:var(--color-ash)]">
          <span>© {year} The Nerve. All rights reserved.</span>
          <span>
            Built by{" "}
            <a
              href="https://voidtechnology.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[color:var(--color-bone)] hover:text-[color:var(--color-nerve-hot)] transition-colors"
            >
              Matt Corwin / Void Technology
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
