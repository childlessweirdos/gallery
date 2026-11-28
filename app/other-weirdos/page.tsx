import type { Metadata } from "next";
import { WeirdoSubmit } from "@/components/WeirdoSubmit";
import { listedWeirdos } from "@/content/weirdos";

export const metadata: Metadata = {
  title: "Other Weirdos",
  description:
    "A growing collection of independent artists, illustrators, makers, and other creative weirdos.",
};

function safeHttp(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
    return parsed.toString();
  } catch {
    return "";
  }
}

function safeBanner(banner: string | undefined) {
  if (!banner || !/^\/weirdos\/[a-z0-9-]+\.(jpg|png|webp)$/.test(banner)) return "";
  return banner;
}

export default function OtherWeirdosPage() {
  const people = listedWeirdos().flatMap((person) => {
    const url = safeHttp(person.url);
    if (!url) return [];
    return [{ ...person, url, banner: safeBanner(person.banner) }];
  });

  return (
    <article className="mx-auto w-full max-w-6xl py-10">
      <h1 className="font-display text-5xl leading-[0.9] tracking-[-0.03em]">Other Weirdos</h1>
      <div className="mt-6 max-w-xl space-y-4 font-sans text-sm leading-relaxed">
        <p>The internet is full of people making interesting things in their own little corners.</p>
        <p>
          This is a growing collection of independent artists, illustrators, makers, and other creative
          weirdos worth spending some time with.
        </p>
        <p>No rankings. No paid placements. Just people making things.</p>
      </div>
      {people.length ? (
        <ul className="mt-12 max-w-xl">
          {people.map((person) => (
            <li key={person.url} className="border-t border-ink py-5">
              {person.banner ? (
                <a href={person.url} target="_blank" rel="noreferrer" className="mb-4 block">
                  <img src={person.banner} alt={person.name} className="w-full border border-ink object-cover" />
                </a>
              ) : null}
              <p className="font-display text-3xl leading-none tracking-[-0.03em]">{person.name}</p>
              <p className="mt-2 font-sans text-sm leading-relaxed">{person.line}</p>
              <a
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className="ink-link mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                Visit their corner
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <section className="mt-16 max-w-xl">
        <h2 className="font-display text-3xl leading-none tracking-[-0.03em]">Are you another weirdo?</h2>
        <div className="mt-4 space-y-4 font-sans text-sm leading-relaxed">
          <p>
            If you make things and have somewhere you share them, send the corner. Personal sites,
            portfolios, comics, zines, and social pages are welcome. A single image can come along,
            if you want a piece shown beside the link.
          </p>
          <p>Submissions are read personally. This is a curated collection, not an automated directory.</p>
        </div>
        <WeirdoSubmit />
      </section>
    </article>
  );
}
