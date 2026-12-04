import type { Metadata } from "next";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { closeStudio } from "@/app/studio/actions";
import { StudioGate } from "@/components/StudioGate";
import { readPrintRequests } from "@/lib/print-interest";
import { readCorners } from "@/lib/weirdo-submissions";
import { sessionValid, studioConfigured, studioCookie } from "@/lib/studio-gate";

export const instant = false;

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

function when(at: number) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/New_York",
  }).format(new Date(at));
}

export default function StudioPage() {
  return (
    <article className="mx-auto w-full max-w-6xl py-10">
      <h1 className="font-display text-5xl leading-[0.9] tracking-[-0.03em]">Studio</h1>
      <Suspense fallback={<p className="mt-6 font-sans text-sm">Opening.</p>}>
        <StudioAccess />
      </Suspense>
    </article>
  );
}

async function StudioAccess() {
  await connection();
  const jar = await cookies();

  if (!studioConfigured()) {
    return (
      <p className="mt-6 max-w-[36ch] font-sans text-sm leading-relaxed">
        The gate is not connected yet.
      </p>
    );
  }

  if (!sessionValid(jar.get(studioCookie.name)?.value)) {
    return (
      <>
        <p className="mt-6 max-w-[36ch] font-sans text-sm leading-relaxed">
          The lists are behind this gate.
        </p>
        <StudioGate />
      </>
    );
  }

  return <StudioList />;
}

async function StudioList() {
  let rows: Awaited<ReturnType<typeof readPrintRequests>> = [];
  let corners: Awaited<ReturnType<typeof readCorners>> = [];
  let failed = false;
  let cornersFailed = false;
  try {
    rows = await readPrintRequests();
  } catch {
    failed = true;
  }
  try {
    corners = await readCorners();
  } catch {
    cornersFailed = true;
  }

  return (
    <>
      <form action={closeStudio} className="mt-6">
        <button
          type="submit"
          className="font-mono text-[11px] uppercase tracking-[0.14em] underline"
        >
          Close the studio
        </button>
      </form>
      <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em]">
        Print requests
      </h2>
      {failed ? (
        <p className="mt-4 font-sans text-sm">The list could not be read.</p>
      ) : rows.length === 0 ? (
        <p className="mt-4 font-sans text-sm">No one has asked yet.</p>
      ) : (
        <ul className="mt-4 max-w-xl">
          {rows.map((row) => (
            <li key={`${row.slug}-${row.email}-${row.at}`} className="border-t border-ink py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]">{row.title}</p>
              <p className="mt-1 font-sans text-sm">{row.email}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
                {when(row.at)}
              </p>
            </li>
          ))}
        </ul>
      )}
      <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em]">Submissions</h2>
      {cornersFailed ? (
        <p className="mt-4 font-sans text-sm">The list could not be read.</p>
      ) : corners.length === 0 ? (
        <p className="mt-4 font-sans text-sm">No one has sent a link yet.</p>
      ) : (
        <ul className="mt-4 max-w-xl">
          {corners.map((row) => (
            <li key={`${row.email}-${row.url}-${row.at}`} className="border-t border-ink py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]">{row.name}</p>
              <p className="mt-1 font-sans text-sm leading-relaxed">{row.line}</p>
              <a
                href={row.url}
                target="_blank"
                rel="noreferrer"
                className="ink-link mt-1 inline-block font-sans text-sm"
              >
                {row.url}
              </a>
              <p className="mt-1 font-sans text-sm">{row.email}</p>
              {row.collection ? (
                <p className="mt-2 font-sans text-sm leading-relaxed">
                  Wants a collection on the site.
                  {row.collectionNote ? ` ${row.collectionNote}` : ""}
                </p>
              ) : null}
              {row.bannerId ? (
                <>
                  <img
                    src={`/studio/banner/${row.bannerId}`}
                    alt=""
                    className="mt-3 w-full border border-ink object-cover"
                  />
                  <p className="mt-2 font-sans text-sm leading-relaxed">
                    Cleared for this page only, beside the link. Not for sale, print, or any other use.
                  </p>
                </>
              ) : null}
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
                {when(row.at)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
