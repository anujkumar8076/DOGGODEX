import type { Metadata } from "next";
import { DexView } from "@/components/dex/DexView";

export const metadata: Metadata = {
  title: "Dex",
  description: "The DoggoDex — every breed you can discover, with silhouettes for the ones you haven't caught yet.",
};

export default function DexPage() {
  return <DexView />;
}
