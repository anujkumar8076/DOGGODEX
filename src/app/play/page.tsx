import type { Metadata } from "next";
import { PlayFlow } from "@/components/flow/PlayFlow";

export const metadata: Metadata = {
  title: "Play",
  description:
    "Upload a dog photo, identify the breed, and play the frisbee mini-game to unlock a collectible figurine.",
};

export default function PlayPage() {
  return <PlayFlow />;
}
