import type { Metadata } from "next";
import Image from "next/image";
import { Frame } from "@/components/Frame";
import { TwoTruths } from "@/components/TwoTruths";
import { profile } from "@/content/profile";
import { site } from "@/content/site";
import portrait from "@/public/profile/dani.jpg";

const description = `Meet ${site.artist}, the Pittsburgh-based mixed-media illustrator behind ${site.name}, exploring character, fashion, and unconventional beauty.`;

export const metadata: Metadata = {
  title: {
    absolute: `${site.artist} | Artist Behind ${site.name}`,
  },
  description,
};

export default function ProfilePage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.artist,
    url: `${site.url}/profile`,
    jobTitle: "Illustrator",
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pittsburgh",
      addressRegion: "PA",
      addressCountry: "US",
    },
    knowsAbout: ["Illustration", "Jazz", "Character design"],
    sameAs: [site.instagram, site.kofi],
  };

  return (
    <article className="mx-auto w-full max-w-6xl flex-1 py-6 lg:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />

      <section className="grid grid-cols-1 content-center gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-10">
        <div className="lg:col-span-5">
          <h1 className="font-display text-5xl leading-[0.9] tracking-[-0.03em]">Profile</h1>
          <p className="mt-6 font-display text-[clamp(1.7rem,3vw,2.35rem)] italic leading-[1.05] tracking-[-0.02em]">
            {site.artist}
          </p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em]">{profile.place}</p>
          <dl className="mt-6 max-w-sm space-y-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em]">
            <div>
              <dt className="text-ink/55">Medium</dt>
              <dd className="mt-1 normal-case tracking-normal">{profile.medium}</dd>
            </div>
            <div>
              <dt className="text-ink/55">Education</dt>
              <dd className="mt-1 normal-case tracking-normal">{profile.education}</dd>
            </div>
          </dl>
          <p className="mt-6">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="ink-link font-mono text-[11px] uppercase tracking-[0.16em]"
            >
              @childlessweirdos
            </a>
          </p>
          <p className="mt-3">
            <a
              href={site.kofi}
              target="_blank"
              rel="noreferrer"
              className="ink-link font-mono text-[11px] uppercase tracking-[0.16em] text-vermilion"
            >
              Support the weird
            </a>
          </p>
        </div>

        <figure className="w-fit max-w-full lg:col-span-7 lg:justify-self-end">
          <div className="sheet-in">
            <Frame>
              <Image
                src={portrait}
                alt="Illustrated self-portrait of Dani Houston-Stief wearing glasses, gold earrings, a dark sweater, and lavender nail polish, holding a dip pen against a lime-green graphic background."
                priority
                quality={90}
                sizes="(min-width: 1024px) 42rem, 100vw"
                className="h-auto max-h-[78vh] w-auto max-w-full"
              />
            </Frame>
            <figcaption className="plate-in mt-3 flex flex-wrap items-baseline justify-end gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span>Self-portrait</span>
              <span className="text-ink/55">2026</span>
            </figcaption>
            <p className="mt-2 text-right font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">
              13.38 × 17.72 in
            </p>
          </div>
        </figure>
      </section>

      <blockquote className="mx-auto mt-16 max-w-3xl border-t border-ink pt-10 text-center lg:mt-20">
        <p className="font-display text-[clamp(1.85rem,4vw,3rem)] italic leading-[1.05] tracking-[-0.03em]">
          &ldquo;{profile.quote}&rdquo;
        </p>
        <cite className="mt-6 block font-mono text-[11px] uppercase not-italic tracking-[0.16em] text-ink/55">
          — {site.artist}
        </cite>
      </blockquote>

      <section className="mx-auto mt-16 max-w-3xl lg:mt-20">
        <h2 className="font-display text-4xl leading-[0.95] tracking-[-0.03em]">
          {profile.biographyTitle}
        </h2>
        {profile.biography.map((paragraph) => (
          <p key={paragraph} className="mt-5 font-sans text-sm leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-3xl border-t border-ink pt-10 lg:mt-20">
        <h2 className="font-display text-4xl leading-[0.95] tracking-[-0.03em]">
          {profile.gameTitle}
        </h2>
        {profile.gameIntro.map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-xl font-sans text-sm leading-relaxed">
            {paragraph}
          </p>
        ))}
        <TwoTruths />
      </section>
    </article>
  );
}
