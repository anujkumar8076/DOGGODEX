import type { Metadata } from "next";
import Link from "next/link";
import { decodeCard } from "@/lib/share";
import { SITE } from "@/lib/constants";
import { SharedCardView } from "@/components/share/SharedCardView";
import { Button } from "@/components/ui/button";
import { DoodleDog } from "@/components/brand/DoodleDog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const card = decodeCard(code);
  if (!card) {
    return { title: "Card not found" };
  }
  const title = card.isMystery
    ? `A wild Mystery Mutt on ${SITE.name}`
    : `${card.rarity} ${card.breed} · ${card.score} PWR`;
  const description = card.isMystery
    ? "Someone shared a Mystery Mutt with you. Adopt a copy into your own kennel — free, no sign-up."
    : `Someone caught a ${card.rarity} ${card.breed}. Adopt a copy into your kennel — free, no sign-up.`;

  // The dynamic OG image is auto-attached from the colocated opengraph-image.tsx.
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SharedCardPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const card = decodeCard(code);

  if (!card) {
    return (
      <div className="container grid min-h-[60vh] place-items-center py-16 text-center">
        <div>
          <div className="mx-auto size-36 -rotate-6">
            <DoodleDog hue={30} build="toy" variant="silhouette" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold">
            This card got away
          </h1>
          <p className="mx-auto mt-2 max-w-sm font-semibold text-ink/60">
            The share link looks broken or incomplete. But you can always mint a
            fresh one of your own!
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link href="/play">Make your own card</Link>
          </Button>
        </div>
      </div>
    );
  }

  return <SharedCardView card={card} />;
}
