import type { Metadata } from "next";
import Image from "next/image";
import { processPage } from "@/content/process";
import desk from "@/public/process/desk.jpg";
import materials from "@/public/process/materials.jpg";

const pictures = {
  desk: {
    image: desk,
    alt: "A graphite construction drawing on the desk, with dress options and a body menu on the sheet, beside dip pens, markers, a watercolor pan, and color swatches.",
  },
  materials: {
    image: materials,
    alt: "A bin of alcohol markers beside cups of graphite and colored pencils.",
  },
} as const;

export const metadata: Metadata = {
  title: processPage.title,
  description: processPage.lede,
};

export default function ProcessPage() {
  return (
    <article className="mx-auto w-full max-w-6xl py-10">
      <h1 className="font-display text-5xl leading-[0.9] tracking-[-0.03em]">
        {processPage.title}
      </h1>
      <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed">{processPage.lede}</p>
      {processPage.sections.map((section) => (
        <section key={section.title} className="mt-12 max-w-3xl">
          <h2 className="max-w-xl font-display text-3xl leading-none tracking-[-0.03em]">
            {section.title}
          </h2>
          <div className="max-w-xl">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 font-sans text-sm leading-relaxed">
                {paragraph}
              </p>
            ))}
            {"materials" in section ? (
              <dl className="mt-6">
                {section.materials.map((item) => (
                  <div
                    key={item.name}
                    className="border-t border-ink py-2.5 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-x-4"
                  >
                    <dt className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em]">
                      {item.name}
                    </dt>
                    <dd className="font-sans text-sm leading-relaxed">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {"close" in section ? (
              <p className="mt-4 font-sans text-sm leading-relaxed">{section.close}</p>
            ) : null}
          </div>
          {"image" in section ? (
            <figure className="mt-8">
              <Image
                src={pictures[section.image].image}
                alt={pictures[section.image].alt}
                sizes="(min-width: 768px) 48rem, 100vw"
                className="h-auto w-full"
              />
              <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55">
                {section.caption}
              </figcaption>
            </figure>
          ) : null}
        </section>
      ))}
    </article>
  );
}
