import Link from "next/link";
import { GalleryViewSwitch } from "@/components/GalleryViewSwitch";
import { WorkGallery } from "@/components/WorkGallery";
import type { Artwork } from "@/lib/types";

function countLine(count: number): string {
  return `${count} drawing${count === 1 ? "" : "s"}.`;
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
      <div className="mt-8">
        <WorkGallery artworks={artworks} />
      </div>
    </div>
  );
}
