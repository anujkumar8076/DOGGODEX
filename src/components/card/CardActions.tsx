"use client";

import * as React from "react";
import { Check, Download, Link2, Loader2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadCardPng } from "@/lib/cardImage";
import { encodeCard } from "@/lib/share";
import type { DogCard, IdentifyResult } from "@/lib/types";

type Action = "dl" | "link" | "share";

interface CardActionsProps {
  cardRef: React.RefObject<HTMLElement | null>;
  card: IdentifyResult | DogCard;
}

export function CardActions({ cardRef, card }: CardActionsProps) {
  const [busy, setBusy] = React.useState<Action | null>(null);
  const [done, setDone] = React.useState<Action | null>(null);

  const flash = (a: Action) => {
    setDone(a);
    setTimeout(() => setDone(null), 1600);
  };

  const shareLink = () =>
    `${window.location.origin}/c/${encodeCard(card)}`;

  const onDownload = async () => {
    if (!cardRef.current) return;
    setBusy("dl");
    try {
      await downloadCardPng(cardRef.current, card.breed);
      flash("dl");
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(null);
    }
  };

  const onCopy = async () => {
    setBusy("link");
    try {
      await navigator.clipboard.writeText(shareLink());
      flash("link");
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(null);
    }
  };

  const onShare = async () => {
    const url = shareLink();
    const text = card.isMystery
      ? `I found a ${card.breed} on DoggoDex! 🐶 Adopt a copy:`
      : `I caught a ${card.rarity} ${card.breed} on DoggoDex! 🐶 Adopt a copy:`;
    setBusy("share");
    try {
      if (navigator.share) {
        await navigator.share({ title: "DoggoDex", text, url });
      } else {
        await navigator.clipboard.writeText(url);
        flash("link");
      }
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") console.error(e);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex w-full max-w-[20rem] gap-2">
      <ActionButton
        onClick={onDownload}
        busy={busy === "dl"}
        done={done === "dl"}
        disabled={busy !== null}
        idle={<Download strokeWidth={2.6} />}
        label="PNG"
        doneLabel="Saved!"
        variant="cream"
      />
      <ActionButton
        onClick={onCopy}
        busy={busy === "link"}
        done={done === "link"}
        disabled={busy !== null}
        idle={<Link2 strokeWidth={2.6} />}
        label="Link"
        doneLabel="Copied!"
        variant="cream"
      />
      <ActionButton
        onClick={onShare}
        busy={busy === "share"}
        done={done === "share"}
        disabled={busy !== null}
        idle={<Share2 strokeWidth={2.6} />}
        label="Share"
        doneLabel="Shared!"
        variant="secondary"
      />
    </div>
  );
}

function ActionButton({
  onClick,
  busy,
  done,
  disabled,
  idle,
  label,
  doneLabel,
  variant,
}: {
  onClick: () => void;
  busy: boolean;
  done: boolean;
  disabled: boolean;
  idle: React.ReactNode;
  label: string;
  doneLabel: string;
  variant: "cream" | "secondary";
}) {
  return (
    <Button
      variant={variant}
      size="sm"
      className="flex-1 px-2"
      onClick={onClick}
      disabled={disabled}
    >
      {busy ? <Loader2 className="animate-spin" /> : done ? <Check strokeWidth={3} /> : idle}
      <span className="truncate">{done ? doneLabel : label}</span>
    </Button>
  );
}
