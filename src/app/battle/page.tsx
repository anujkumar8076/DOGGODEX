import type { Metadata } from "next";
import { BattleView } from "@/components/battle/BattleView";

export const metadata: Metadata = {
  title: "Battle",
  description: "Pit two collected dogs head-to-head by power score. Who's the goodest boy?",
};

export default function BattlePage() {
  return <BattleView />;
}
