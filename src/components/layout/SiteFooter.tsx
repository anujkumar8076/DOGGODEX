import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { PawIcon } from "@/components/brand/icons";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t-3 border-outline bg-cream pb-20 md:pb-0">
      <div className="container py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Wordmark className="text-2xl" />
            <p className="mt-3 text-sm font-medium text-ink/70">{SITE.tagline}</p>
            <p className="mt-1 text-xs text-ink/50">
              A handcrafted collectible game. No accounts, no tracking — your
              kennel lives in your browser.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-bold">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex items-center gap-1.5 text-ink/80 hover:text-amber"
              >
                <PawIcon className="size-4" />
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="dashed-rule my-8" />

        <p className="text-center text-xs font-medium text-ink/50">
          © {2026} DoggoDex · Built for good boys everywhere · Every good boy
          deserves a card.
        </p>
      </div>
    </footer>
  );
}
