import Link from "next/link";
import { DoodleDog } from "@/components/brand/DoodleDog";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <div className="mx-auto size-40 -rotate-6">
          <DoodleDog hue={28} build="compact" />
        </div>
        <p className="font-pixel text-sm text-ink/50">error 404</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold">This pup ran off</h1>
        <p className="mx-auto mt-3 max-w-sm font-semibold text-ink/60">
          The page you&apos;re looking for fetched a frisbee and never came back.
          Let&apos;s get you home.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild size="lg" variant="cream">
            <Link href="/play">Start collecting</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
