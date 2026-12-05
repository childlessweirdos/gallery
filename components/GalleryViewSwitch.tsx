import Link from "next/link";

const cell =
  "px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.16em]";

const views = [
  { id: "gallery", href: "/work", label: "Gallery" },
  { id: "newest", href: "/work/latest", label: "Newest" },
  { id: "kiosk", href: "/kiosk", label: "Kiosk" },
] as const;

export function GalleryViewSwitch({ mode }: { mode: (typeof views)[number]["id"] }) {
  return (
    <div
      data-kiosk-settings
      className="flex w-fit border border-ink"
      role="navigation"
      aria-label="Gallery view"
    >
      {views.map((view, index) => {
        const edge = index === 0 ? "" : "border-l border-ink";
        if (mode === view.id) {
          return (
            <span key={view.id} aria-current="page" className={`${cell} ${edge} bg-ink text-paper`}>
              {view.label}
            </span>
          );
        }
        return (
          <Link
            key={view.id}
            href={view.href}
            className={`${cell} ${edge} hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper`}
          >
            {view.label}
          </Link>
        );
      })}
    </div>
  );
}
