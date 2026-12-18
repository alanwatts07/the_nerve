import Image from "next/image";

const PHOTOS: { src: string; alt: string; caption: string }[] = [
  { src: "/photos/bar-stage.webp", alt: "The bar at The Nerve, stools lined up toward the stage glowing pink at the back", caption: "The bar" },
  { src: "/photos/stage.webp", alt: "The Nerve's stage with stage lights and a lit-up DJ booth", caption: "The stage" },
  { src: "/photos/duck-photobooth.webp", alt: "A Lucky Duck claw machine next to the photo booth", caption: "Lucky Duck + photo booth" },
  { src: "/photos/room.webp", alt: "The full room at The Nerve, from the front door to the stage", caption: "The room" },
];

// A strip of real photos of the place.
export function TheRoom() {
  return (
    <section aria-label="Photos of The Nerve" className="relative pb-24 sm:pb-32 bg-[color:var(--color-charcoal)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {PHOTOS.map((p) => (
            <figure key={p.src} className="group relative overflow-hidden border border-white/5 hover:border-[color:var(--color-nerve)]/60 transition-colors">
              <Image
                src={p.src}
                alt={p.alt}
                width={600}
                height={798}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pt-10 pb-3 text-xs uppercase tracking-[0.2em]">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
