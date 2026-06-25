"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, Swords, Upload, X } from "lucide-react";
import { DogCard } from "@/components/card/DogCard";
import { DoodleDog } from "@/components/brand/DoodleDog";
import { Button } from "@/components/ui/button";
import { useKennel } from "@/hooks/useKennel";
import { useMounted } from "@/hooks/useMounted";
import { celebrate } from "@/lib/confetti";
import { sfx } from "@/lib/sound";
import type { DogCard as DogCardType } from "@/lib/types";
import { cn } from "@/lib/utils";

type Phase = "pick" | "fight" | "result";

export function BattleView() {
  const mounted = useMounted();
  const { cards } = useKennel();
  const [a, setA] = React.useState<DogCardType | null>(null);
  const [b, setB] = React.useState<DogCardType | null>(null);
  const [phase, setPhase] = React.useState<Phase>("pick");

  const assign = (card: DogCardType) => {
    if (a?.id === card.id) return setA(null);
    if (b?.id === card.id) return setB(null);
    if (!a) setA(card);
    else if (!b) setB(card);
    sfx.play("click");
  };

  const fight = () => {
    if (!a || !b) return;
    setPhase("fight");
    sfx.play("scan");
    window.setTimeout(() => {
      setPhase("result");
      const winner = a.score === b.score ? null : a.score > b.score ? a : b;
      if (winner) {
        sfx.play("unlock");
        celebrate();
      } else {
        sfx.play("daily");
      }
    }, 1400);
  };

  const reset = () => {
    setPhase("pick");
  };

  const winner =
    a && b ? (a.score === b.score ? null : a.score > b.score ? a : b) : null;

  if (mounted && cards.length < 2) {
    return (
      <div className="container max-w-2xl py-16 text-center">
        <Header />
        <div className="toy-panel mx-auto mt-8 max-w-md p-10">
          <div className="mx-auto mb-4 flex w-fit gap-2">
            <DoodleDog hue={30} build="sturdy" className="size-20" />
            <DoodleDog hue={210} build="tall" className="size-20" />
          </div>
          <h2 className="font-display text-2xl font-extrabold">Need two good boys</h2>
          <p className="mx-auto mt-2 max-w-xs font-semibold text-ink/60">
            Collect at least two dogs to start a battle. Who&apos;s the goodest of
            them all?
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/play">
              <Upload /> Collect more dogs
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-5xl py-10">
      <Header />

      {/* arena */}
      <div className="relative mt-10 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
        <Slot card={a} onClear={() => setA(null)} side="left" phase={phase} winner={winner} />

        <div className="relative z-10 grid place-items-center">
          <AnimatePresence mode="wait">
            {phase === "result" ? (
              <motion.div
                key="res"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center"
              >
                {winner ? (
                  <Crown className="mx-auto size-10 text-amber-deep" />
                ) : (
                  <span className="font-pixel text-xs">TIE</span>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="vs"
                animate={phase === "fight" ? { scale: [1, 1.4, 1], rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.6, repeat: phase === "fight" ? 1 : 0 }}
                className="grid size-14 place-items-center rounded-full border-3 border-outline bg-ink text-cream shadow-toy-sm sm:size-16"
              >
                <span className="font-display text-xl font-black sm:text-2xl">VS</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Slot card={b} onClear={() => setB(null)} side="right" phase={phase} winner={winner} />
      </div>

      {/* controls */}
      <div className="mt-8 flex justify-center">
        {phase === "result" ? (
          <div className="text-center">
            <p className="mb-3 font-display text-2xl font-extrabold">
              {winner ? `${winner.breed} wins!` : "It's a tie — everyone's a good boy! 🏅"}
            </p>
            <Button size="lg" onClick={reset}>
              <Swords /> Battle again
            </Button>
          </div>
        ) : (
          <Button size="xl" disabled={!a || !b || phase === "fight"} onClick={fight}>
            <Swords /> {phase === "fight" ? "Fighting…" : "Fight!"}
          </Button>
        )}
      </div>

      {/* roster */}
      {phase === "pick" && (
        <div className="mt-10">
          <p className="eyebrow mb-3 text-center">Tap two dogs to enter them</p>
          <div className="flex flex-wrap justify-center gap-3">
            {(mounted ? cards : []).map((c) => {
              const picked = a?.id === c.id || b?.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => assign(c)}
                  className={cn(
                    "flex w-24 flex-col items-center rounded-2xl border-3 border-outline p-2 transition-all",
                    picked ? "bg-amber shadow-toy-sm -translate-y-1" : "bg-white hover:-translate-y-1"
                  )}
                >
                  <div className="grid aspect-square w-full place-items-center">
                    {c.image.startsWith("data:") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.image} alt="" className="size-full rounded-lg object-cover" />
                    ) : (
                      <DoodleDog hue={c.hue} build={c.build} />
                    )}
                  </div>
                  <span className="mt-1 line-clamp-1 text-[0.7rem] font-extrabold">
                    {c.breed}
                  </span>
                  <span className="font-pixel text-[0.55rem] text-ink/50">PWR {c.score}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function Header() {
  return (
    <div className="text-center">
      <span className="eyebrow">head to head</span>
      <h1 className="mt-1 font-display text-4xl font-extrabold sm:text-5xl">
        Doggo Battle
      </h1>
      <p className="mt-2 font-semibold text-ink/60">
        Two pups enter. The higher power score wins bragging rights.
      </p>
    </div>
  );
}

function Slot({
  card,
  onClear,
  side,
  phase,
  winner,
}: {
  card: DogCardType | null;
  onClear: () => void;
  side: "left" | "right";
  phase: Phase;
  winner: DogCardType | null;
}) {
  const isWinner = phase === "result" && winner && winner.id === card?.id;
  const isLoser = phase === "result" && winner && card && winner.id !== card.id;

  return (
    <motion.div
      className="relative flex justify-center [perspective:1000px]"
      animate={
        phase === "fight"
          ? { x: side === "left" ? [0, 30, 0] : [0, -30, 0] }
          : isLoser
          ? { opacity: 0.5, scale: 0.9, rotate: side === "left" ? -6 : 6 }
          : isWinner
          ? { scale: 1.05 }
          : {}
      }
      transition={{ duration: 0.5 }}
    >
      {card ? (
        <div className="relative">
          {isWinner && (
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute -top-7 left-1/2 z-10 -translate-x-1/2 text-3xl"
            >
              👑
            </motion.div>
          )}
          <DogCard card={card} interactive={false} className="max-w-[12rem] sm:max-w-[14rem]" />
          {phase === "pick" && (
            <button
              onClick={onClear}
              className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full border-3 border-outline bg-cream shadow-toy-sm"
              aria-label="Remove"
            >
              <X className="size-4" strokeWidth={3} />
            </button>
          )}
        </div>
      ) : (
        <div className="grid aspect-[3/4.15] w-full max-w-[12rem] place-items-center rounded-toy border-3 border-dashed border-outline bg-white/50 sm:max-w-[14rem]">
          <span className="px-4 text-center font-display font-extrabold text-ink/40">
            Pick a dog
          </span>
        </div>
      )}
    </motion.div>
  );
}
