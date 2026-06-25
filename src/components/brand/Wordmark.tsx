import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
  /** Two-tone "DOGGO" + "DEX" colour split. */
  split?: boolean;
  as?: "span" | "h1";
}

/**
 * The DOGGODEX wordmark. Heavy, condensed, all-caps with a hard ink drop —
 * the same energy as a cartridge-era game logo.
 */
export function Wordmark({ className, split = true, as = "span" }: WordmarkProps) {
  const Comp = as;
  return (
    <Comp
      className={cn(
        "font-display font-extrabold uppercase tracking-tight leading-none",
        "[text-shadow:3px_3px_0_#222]",
        className
      )}
      style={{ letterSpacing: "-0.03em" }}
    >
      <span className="text-ink">DOGGO</span>
      <span className={split ? "text-amber" : "text-ink"}>DEX</span>
    </Comp>
  );
}
