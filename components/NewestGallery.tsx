import Image from "next/image";
import Link from "next/link";
import { Frame } from "@/components/Frame";
import { GalleryViewSwitch } from "@/components/GalleryViewSwitch";
import type { Artwork } from "@/lib/types";

function countLine(count: number): string {
  return `${count} drawing${count === 1 ? "" : "s"}.`;
}

function DrawingCard({ artwork, priority }: { artwork: Artwork; priority?: boolean }) {
  return (
    <li>
      <Link href={`/work/${artwork.slug}`} className="group block">
        <Frame className="w-full">
          <div className="relative aspect-square w-full">
            <Image
              src={artwork.thumbnail ?? artwork.image}
              alt={artwork.altText}
              fill
              priority={priority}
              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"
              className="object-contain"
            />
          </div>
        </Frame>
        <h2 className="mt-4 text-balance font-display text-3xl leading-none tracking-[-0.03em]">
          <span className="ink-link">{artwork.title}</span>
        </h2>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
          {artwork.year}
        </p>
      </Link>
    </li>
  );
}

export function NewestGallery({ artworks }: { artworks: Artwork[] }) {
  return (
    <div className="mx-auto w-full max-w-6xl pb-4">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
            <Link href="/work" className="ink-link">
              Gallery
            </Link>
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[0.9] tracking-[-0.03em]">Newest</h1>
          <p className="mt-4 max-w-md font-sans text-sm leading-relaxed">
            Every drawing, newest first.
          </p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
            {countLine(artworks.length)}
          </p>
        </div>
        <GalleryViewSwitch mode="newest" />
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {artworks.map((artwork, index) => (
          <DrawingCard key={artwork.id} artwork={artwork} priority={index < 3} />
        ))}
      </ul>
    </div>
  );
}
