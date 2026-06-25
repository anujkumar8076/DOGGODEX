"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DogCard } from "@/components/card/DogCard";
import { CardActions } from "@/components/card/CardActions";
import { rarityMeta } from "@/lib/rarity";
import { formatDate } from "@/lib/utils";
import type { DogCard as DogCardType } from "@/lib/types";

interface DogDetailModalProps {
  card: DogCardType | null;
  onOpenChange: (v: boolean) => void;
  onRemove?: (id: string) => void;
  readOnly?: boolean;
}

export function DogDetailModal({
  card,
  onOpenChange,
  onRemove,
  readOnly,
}: DogDetailModalProps) {
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const [confirming, setConfirming] = React.useState(false);

  React.useEffect(() => {
    if (!card) setConfirming(false);
  }, [card]);

  if (!card) return null;
  const rm = rarityMeta(card.rarity);

  return (
    <Dialog open={!!card} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-cream">
        <DialogTitle className="sr-only">{card.breed}</DialogTitle>
        <DialogDescription className="sr-only">
          Card details for {card.breed}.
        </DialogDescription>

        <div className="grid gap-6 sm:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center gap-3 [perspective:1000px]">
            <DogCard ref={cardRef} card={card} />
            {!readOnly && <CardActions cardRef={cardRef} card={card} />}
          </div>

          <div className="flex flex-col">
            <span className="eyebrow">{card.source === "daily" ? "Daily pull" : "Your catch"}</span>
            <h2 className="mt-1 font-display text-2xl font-extrabold leading-tight">
              {card.breed}
            </h2>

            <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <Meta label="Rarity" value={`${rm.emoji} ${card.rarity}`} />
              <Meta label="Power" value={String(card.score)} />
              <Meta label="Temperament" value={card.temperament} />
              <Meta label="Confidence" value={`${card.confidence}%`} />
              {card.shiny && <Meta label="Variant" value="✨ Shiny" />}
              <Meta label="Collected" value={formatDate(card.collectedAt)} />
            </dl>

            <div className="mt-4 rounded-xl border-3 border-outline bg-white p-3">
              <p className="eyebrow mb-1">Dex entry</p>
              <p className="text-sm font-semibold text-ink/80">{card.lore}</p>
            </div>

            {!readOnly && onRemove && (
              <div className="mt-auto pt-5">
                {confirming ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-ink/70">Release this pup?</span>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        onRemove(card.id);
                        onOpenChange(false);
                      }}
                    >
                      Yes, release
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setConfirming(false)}
                    >
                      Keep
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => setConfirming(true)}
                  >
                    <Trash2 className="size-4" /> Release from kennel
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border-3 border-outline bg-white px-3 py-1.5">
      <dt className="text-[0.65rem] font-bold uppercase tracking-wide text-ink/45">
        {label}
      </dt>
      <dd className="font-extrabold text-ink">{value}</dd>
    </div>
  );
}
