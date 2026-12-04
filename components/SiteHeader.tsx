"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InkMark } from "@/components/InkMark";
import { site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const onWork = pathname.startsWith("/work");
  const onProcess = pathname.startsWith("/process");
  const onWeirdos = pathname.startsWith("/other-weirdos");
  const onKiosk = pathname === "/kiosk";
  const onComics = pathname.startsWith("/comics");
  const onContact = pathname.startsWith("/contact");

  return (
    <header className={`px-5 md:px-10 ${onWeirdos ? "pt-3" : "pt-5"}`}>
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
          <span>{site.city}</span>
          <span>{site.issue}</span>
        </div>
        <InkMark className={onWeirdos ? "mt-1 w-12" : "mt-2 w-16"} />
        <div className={`${onWeirdos ? "py-2" : "py-4"} xl:flex xl:items-baseline xl:justify-between xl:gap-x-5`}>
          <Link
            href="/"
            className="whitespace-nowrap font-display text-xl leading-none tracking-[-0.03em]"
          >
            {site.name}
          </Link>
          <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] sm:gap-x-5 sm:text-[11px] sm:tracking-[0.16em] xl:mt-0 xl:justify-end">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Home
            </Link>
            <Link
              href="/work"
              aria-current={onWork ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Gallery
            </Link>
            <Link
              href="/process"
              aria-current={onProcess ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Process
            </Link>
            <Link
              href="/other-weirdos"
              aria-current={onWeirdos ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Other Weirdos
            </Link>
            <Link
              href="/kiosk"
              aria-current={onKiosk ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Kiosk
            </Link>
            <Link
              href="/comics"
              aria-current={onComics ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Comics
            </Link>
            <Link
              href="/contact"
              aria-current={onContact ? "page" : undefined}
              className="ink-link whitespace-nowrap pb-1"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
