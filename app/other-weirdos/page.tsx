import type { Metadata } from "next";
import { WeirdoSubmit } from "@/components/WeirdoSubmit";
import { listedWeirdos, type WeirdoPiece } from "@/content/weirdos";

export const metadata: Metadata = {
  title: "Other Weirdos",
  description: "Links to other artists, illustrators, makers, and creative weirdos.",
};

function linkLabel(url: string) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "instagram.com") return "Instagram";
    return host;
  } catch {
    return "Their page";
  }
}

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

function safePieces(pieces: WeirdoPiece[] | undefined) {
  if (!pieces) return [];
  return pieces.flatMap((piece) => {
    const url = safeHttp(piece.url);
    const title = piece.title.trim();
    if (!url || !title) return [];
    const images = piece.images.flatMap((image) => {
      const file = safeBanner(image.file);
      const alt = image.alt.trim();
      if (!file || !alt) return [];
      return [{ ...image, file, alt }];
    });
    if (!images.length) return [];
    return [{ title, url, images }];
  });
}

export default function OtherWeirdosPage() {
  const people = listedWeirdos().flatMap((person) => {
    const url = safeHttp(person.url);
    if (!url) return [];
    return [{ ...person, url, banner: safeBanner(person.banner), pieces: safePieces(person.pieces) }];
  });

  return (
    <article className="mx-auto w-full max-w-6xl pt-3 pb-10">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
        <h1 className="font-display text-4xl leading-none tracking-[-0.03em]">Other Weirdos</h1>
        <p className="max-w-md font-sans text-sm leading-relaxed lg:text-right">
          Links to other artists, illustrators, makers, and creative weirdos.{" "}
          <a href="#interest" className="ink-link">
            Want a link? A feature?
          </a>
        </p>
      </div>
      {people.length ? (
        <ul className="mt-4">
          {people.map((person) => (
            <li key={person.url} className="border-t border-ink pt-4 pb-8 lg:pt-5">
              {person.banner && !person.pieces.length ? (
                <a href={person.url} target="_blank" rel="noreferrer" className="mb-4 block max-w-2xl">
                  <img src={person.banner} alt={person.name} className="w-full border border-ink object-cover" />
                </a>
              ) : null}
              <div>
                {person.pieces.length ? (
                  <div className="flex items-baseline justify-between gap-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em]">Featured artist</p>
                    <a
                      href={person.url}
                      target="_blank"
                      rel="noreferrer"
                      className="ink-link hidden font-mono text-[11px] uppercase tracking-[0.16em] lg:inline-block"
                    >
                      {linkLabel(person.url)}
                    </a>
                  </div>
                ) : null}
                <p
                  className={`font-display text-4xl leading-none tracking-[-0.03em] lg:text-6xl ${person.pieces.length ? "mt-2" : ""}`}
                >
                  {person.name}
                </p>
                <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed">{person.line}</p>
              </div>
              {person.pieces.length ? (
                <>
                  <div className="mt-4 grid gap-10 lg:hidden">
                    {person.pieces.map((piece) => (
                      <figure key={piece.url}>
                        <figcaption className="font-mono text-[11px] uppercase tracking-[0.16em]">
                          <a href={piece.url} target="_blank" rel="noreferrer" className="ink-link">
                            {piece.title}
                          </a>
                        </figcaption>
                        <div className="mt-3 grid gap-3">
                          {piece.images.map((image) => (
                            <a key={image.file} href={piece.url} target="_blank" rel="noreferrer" className="block">
                              <img
                                src={image.file}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                className="w-full border border-ink"
                              />
                            </a>
                          ))}
                        </div>
                      </figure>
                    ))}
                  </div>
                  <div className="mt-4 hidden lg:grid lg:grid-cols-2 lg:gap-8">
                    {person.pieces.map((piece) => (
                      <figure key={piece.url}>
                        <figcaption className="font-mono text-[11px] uppercase tracking-[0.16em]">
                          <a href={piece.url} target="_blank" rel="noreferrer" className="ink-link">
                            {piece.title}
                          </a>
                        </figcaption>
                        <a href={piece.url} target="_blank" rel="noreferrer" className="mt-3 block">
                          <img
                            src={piece.images[0].file}
                            alt={piece.images[0].alt}
                            width={piece.images[0].width}
                            height={piece.images[0].height}
                            className="w-full border border-ink"
                          />
                        </a>
                      </figure>
                    ))}
                    {person.pieces.flatMap((piece) =>
                      piece.images.slice(1).map((image) => (
                        <a key={image.file} href={piece.url} target="_blank" rel="noreferrer" className="block">
                          <img
                            src={image.file}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            className="w-full border border-ink"
                          />
                        </a>
                      )),
                    )}
                  </div>
                </>
              ) : null}
              <a
                href={person.url}
                target="_blank"
                rel="noreferrer"
                className={`ink-link mt-8 inline-block font-mono text-[11px] uppercase tracking-[0.16em] ${person.pieces.length ? "lg:hidden" : ""}`}
              >
                {linkLabel(person.url)}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <section id="interest" className="mt-16 max-w-xl scroll-mt-8">
        <h2 className="font-display text-3xl leading-none tracking-[-0.03em]">Are you another weirdo?</h2>
        <div className="mt-4 space-y-4 font-sans text-sm leading-relaxed">
          <p>
            If you'd like to have a link displayed here to your creative work, please feel free to
            submit below.
          </p>
          <p>
            If you would like to display a collection of your work on our site, please feel free to
            indicate interest.
          </p>
        </div>
        <WeirdoSubmit />
      </section>
    </article>
  );
}
