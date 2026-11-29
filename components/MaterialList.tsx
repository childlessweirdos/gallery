"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import aPen from "@/public/process/a-pen.jpg";
import coloredPencils from "@/public/process/colored-pencils.jpg";
import gPen from "@/public/process/g-pen.jpg";
import graphite from "@/public/process/graphite.jpg";
import markers from "@/public/process/markers.jpg";

type Material = {
  name: string;
  detail: string;
  note?: string;
  image?: string;
  images?: readonly string[];
};

type Frame = {
  image: StaticImageData;
  alt: string;
  label?: string;
};

const pictures: Record<string, Frame> = {
  graphite: {
    image: graphite,
    alt: "Three Faber-Castell pencils, marked 2H, B, and 2B, lying across a graphite drawing of a figure reaching toward the viewer.",
  },
  markers: {
    image: markers,
    alt: "The same figure blocked in with marker, Artify and Ohuhu alcohol markers above the sheet and Tombow water-based markers along the right.",
  },
  "g-pen": {
    image: gPen,
    alt: "The same figure inked with a G-pen, the pen and a jar of Deleter Black 4 beside the sheet.",
    label: "G-pen",
  },
  "a-pen": {
    image: aPen,
    alt: "The same figure inked with an A-pen, the finer nib and a jar of Deleter Black 4 beside the sheet.",
    label: "A-pen",
  },
  "colored-pencils": {
    image: coloredPencils,
    alt: "The same figure worked in colored pencil over the marker, with Prismacolor, Cezanne, Dragon, and Junesix pencils above the sheet.",
  },
};

function keysOf(item: Material) {
  return item.images ?? (item.image ? [item.image] : []);
}

export function MaterialList({ materials }: { materials: readonly Material[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const current = materials.find((item) => keysOf(item)[0] === open);
  const frames = current ? keysOf(current).flatMap((key) => (pictures[key] ? [pictures[key]] : [])) : [];

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (frames.length) {
      if (!node.open) node.showModal();
    } else if (node.open) {
      node.close();
    }
  }, [frames.length]);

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
          const keys = keysOf(item);
          const pictured = keys.some((key) => pictures[key]);
          const grid =
            "sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-4";
          const name = "font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em]";
          const detail = "font-sans text-sm leading-relaxed";
          if (!pictured) {
            return (
              <div key={item.name} className={`border-t border-ink py-2.5 ${grid}`}>
                <dt className={name}>{item.name}</dt>
                <dd className={detail}>{item.detail}</dd>
              </div>
            );
          }
          return (
            <div key={item.name} className="border-t border-ink">
              <button
                type="button"
                className={`group w-full py-2.5 text-left ${grid}`}
                onClick={() => setOpen(keys[0] ?? null)}
              >
                <span className={`${name} ink-link`}>{item.name}</span>
                <span className={`${detail} flex items-baseline justify-between gap-4`}>
                  <span>{item.detail}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em]">Open</span>
                </span>
              </button>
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
        {current && frames.length ? (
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
            <div className="mt-4 space-y-6">
              {frames.map((frame) => (
                <figure key={frame.label ?? frame.alt}>
                  {frame.label ? (
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em]">{frame.label}</p>
                  ) : null}
                  <Image
                    src={frame.image}
                    alt={frame.alt}
                    sizes="(min-width: 768px) 42rem, 100vw"
                    className="h-auto w-full"
                  />
                </figure>
              ))}
              {current.note ? (
                <p className="whitespace-pre-line font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink/55">
                  {current.note}
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
