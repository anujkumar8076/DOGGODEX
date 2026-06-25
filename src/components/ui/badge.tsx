import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border-3 border-outline px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wide",
        className
      )}
      {...props}
    />
  );
}
