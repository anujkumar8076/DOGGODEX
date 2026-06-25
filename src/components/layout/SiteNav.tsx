"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Swords, Wand2 } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { SoundToggle } from "./SoundToggle";
import { Button } from "@/components/ui/button";
import { useKennel } from "@/hooks/useKennel";
import { useMounted } from "@/hooks/useMounted";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/play", label: "Play", icon: Wand2 },
  { href: "/kennel", label: "Kennel", icon: Home },
  { href: "/dex", label: "Dex", icon: BookOpen },
  { href: "/battle", label: "Battle", icon: Swords },
];

export function SiteNav() {
  const pathname = usePathname();
  const mounted = useMounted();
  const { cards } = useKennel();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b-3 border-outline bg-cream/85 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="DoggoDex home"
          >
            <span className="grid size-9 place-items-center rounded-xl border-3 border-outline bg-amber text-lg shadow-toy-sm">
              🐶
            </span>
            <Wordmark className="text-xl" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {TABS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className={cn(
                  "rounded-full border-3 px-4 py-1.5 text-sm font-bold transition-all",
                  isActive(t.href)
                    ? "border-outline bg-ink text-cream shadow-toy-sm"
                    : "border-transparent text-ink/80 hover:border-outline hover:bg-cream"
                )}
              >
                {t.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/kennel"
              className="hidden items-center gap-1.5 rounded-full border-3 border-outline bg-white px-3 py-1.5 text-sm font-extrabold shadow-toy-sm sm:inline-flex"
              aria-label="Dogs collected"
            >
              🦴 <span className="tabular-nums">{mounted ? cards.length : 0}</span>
            </Link>
            <SoundToggle />
            <Button asChild size="sm" className="hidden sm:inline-flex">
              <Link href="/play">Start</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar — app-like, thumb-friendly */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t-3 border-outline bg-cream/95 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-4">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = isActive(t.href);
            return (
              <Link
                key={t.href}
                href={t.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2.5 text-[0.7rem] font-bold transition-colors",
                  active ? "text-amber" : "text-ink/60"
                )}
              >
                <Icon
                  className={cn("size-6", active && "drop-shadow-[2px_2px_0_#222]")}
                  strokeWidth={active ? 2.8 : 2.2}
                />
                {t.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
