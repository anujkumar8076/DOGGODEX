"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useSound } from "@/hooks/useSound";
import { useMounted } from "@/hooks/useMounted";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export function SoundToggle({ className }: { className?: string }) {
  const mounted = useMounted();
  const { enabled, toggle } = useSound();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={mounted ? enabled : false}
          aria-label={enabled ? "Mute sound effects" : "Enable sound effects"}
          className={cn(
            "grid size-10 place-items-center rounded-full border-3 border-outline bg-cream shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0.5",
            className
          )}
        >
          {mounted && enabled ? (
            <Volume2 className="size-5" strokeWidth={2.5} />
          ) : (
            <VolumeX className="size-5" strokeWidth={2.5} />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent>{enabled ? "Sound on" : "Sound off"} · 8-bit SFX</TooltipContent>
    </Tooltip>
  );
}
