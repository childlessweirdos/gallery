"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import graphite from "@/public/process/graphite.jpg";
import markers from "@/public/process/markers.jpg";

type Material = {
  name: string;
  detail: string;
  note?: string;
  image?: string;
};

const pictures: Record<string, { image: StaticImageData; alt: string }> = {
  graphite: {
    image: graphite,
    alt: "Three Faber-Castell pencils, marked 2H, B, and 2B, lying across a graphite drawing of a figure reaching toward the viewer.",
  },
  markers: {
    image: markers,
    alt: "The same figure blocked in with marker, Artify and Ohuhu alcohol markers above the sheet and Tombow water-based markers along the right.",
  },
};

export function MaterialList({ materials }: { materials: readonly Material[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const current = materials.find((item) => item.image === open);
  const picture = open ? pictures[open] : undefined;

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (picture) {
      if (!node.open) node.showModal();
    } else if (node.open) {
      node.close();
    }
  }, [picture]);

  function dismiss(event: React.MouseEvent<HTMLDialogElement>) {
    const node = dialog.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) node.close();
  }

  return (
    <>
      <dl className="mt-6">
        {materials.map((item) => {
          const pictured = Boolean(item.image && pictures[item.image]);
          const row = "border-t border-ink py-2.5 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-4";
          const name = "font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em]";
          const detail = "font-sans text-sm leading-relaxed";
          if (!pictured || !item.image) {
            return (
              <div key={item.name} className={row}>
                <dt className={name}>{item.name}</dt>
                <dd className={detail}>{item.detail}</dd>
              </div>
            );
          }
          return (
            <div key={item.name} className={row}>
              <dt className={name}>
                <button
                  type="button"
                  className="ink-link text-left"
                  onClick={() => setOpen(item.image ?? null)}
                >
                  {item.name}
                </button>
              </dt>
              <dd className={detail}>{item.detail}</dd>
            </div>
          );
        })}
      </dl>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(null)}
        onClick={dismiss}
        className="m-auto w-[min(42rem,calc(100%-2rem))] max-h-[calc(100dvh-2rem)] overflow-auto border border-ink bg-paper p-4 text-ink backdrop:bg-ink/45"
      >
        {current && picture ? (
          <>
            <div className="flex items-baseline justify-between gap-4">
              <h3 id={titleId} className="font-display text-3xl leading-none tracking-[-0.03em]">
                {current.name}
              </h3>
              <button
                type="button"
                className="font-mono text-[11px] uppercase tracking-[0.14em] underline"
                onClick={() => dialog.current?.close()}
              >
                Close
              </button>
            </div>
            <figure className="mt-4">
              <Image
                src={picture.image}
                alt={picture.alt}
                sizes="(min-width: 768px) 42rem, 100vw"
                className="h-auto w-full"
              />
              {current.note ? (
                <figcaption className="mt-2 whitespace-pre-line font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink/55">
                  {current.note}
                </figcaption>
              ) : null}
            </figure>
          </>
        ) : null}
      </dialog>
    </>
  );
}
