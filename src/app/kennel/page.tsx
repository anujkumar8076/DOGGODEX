import type { Metadata } from "next";
import { KennelView } from "@/components/kennel/KennelView";

export const metadata: Metadata = {
  title: "Kennel",
  description: "Your collection of unlocked dog cards, figurines, and achievements.",
};

export default async function KennelPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  const sp = await searchParams;
  return <KennelView demo={sp?.demo === "1"} />;
}
