import Link from "next/link";

const cell =
  "px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.16em]";

export function GalleryViewSwitch({ mode }: { mode: "gallery" | "kiosk" }) {
  return (
    <div
      data-kiosk-settings
      className="flex w-fit border border-ink"
      role="navigation"
      aria-label="Gallery view"
    >
      {mode === "gallery" ? (
        <span aria-current="page" className={`${cell} bg-ink text-paper`}>
          Gallery
        </span>
      ) : (
        <Link
          href="/work"
          className={`${cell} hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper`}
        >
          Gallery
        </Link>
      )}
      {mode === "kiosk" ? (
        <span aria-current="page" className={`${cell} border-l border-ink bg-ink text-paper`}>
          Kiosk
        </span>
      ) : (
        <Link
          href="/kiosk"
          className={`${cell} border-l border-ink hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper`}
        >
          Kiosk
        </Link>
      )}
    </div>
  );
}
