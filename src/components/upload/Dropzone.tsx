"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ImagePlus, RefreshCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PawIcon } from "@/components/brand/icons";
import { sfx } from "@/lib/sound";
import { cn } from "@/lib/utils";

const ACCEPT = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 8 * 1024 * 1024;

interface DropzoneProps {
  value: string | null;
  onChange: (dataUrl: string | null) => void;
}

export function Dropzone({ value, onChange }: DropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleFile = React.useCallback(
    (file: File | undefined) => {
      setError(null);
      if (!file) return;
      if (!ACCEPT.includes(file.type)) {
        setError("That's not a JPG, PNG, or WebP. Try another photo!");
        sfx.play("miss");
        return;
      }
      if (file.size > MAX_BYTES) {
        setError("Whoa, big pup! Please keep it under 8MB.");
        sfx.play("miss");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        onChange(reader.result as string);
        sfx.play("click");
      };
      reader.onerror = () => setError("Couldn't read that file. Try again?");
      reader.readAsDataURL(file);
    },
    [onChange]
  );

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  if (value) {
    return (
      <div className="relative w-full max-w-md">
        <div className="relative overflow-hidden rounded-toy border-3 border-outline bg-white shadow-toy">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Your dog, ready to identify"
            className="aspect-square w-full object-cover"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove photo"
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border-3 border-outline bg-cream shadow-toy-sm transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <X strokeWidth={3} className="size-5" />
          </button>
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border-3 border-outline bg-rarity-uncommon px-3 py-1 text-xs font-extrabold text-white shadow-toy-sm">
            <PawIcon className="size-4" /> Good photo!
          </div>
        </div>
        <div className="mt-3 flex justify-center">
          <Button variant="cream" size="sm" onClick={() => inputRef.current?.click()}>
            <RefreshCw strokeWidth={2.6} /> Choose a different photo
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT.join(",")}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <motion.button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "group relative grid aspect-[4/3] w-full place-items-center rounded-toy border-3 border-dashed border-outline bg-white/70 p-6 text-center shadow-toy transition-colors",
          dragging && "border-solid bg-amber/20"
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <motion.span
            className="grid size-20 place-items-center rounded-2xl border-3 border-outline bg-amber shadow-toy-sm"
            animate={dragging ? { scale: 1.1, rotate: -6 } : { y: [0, -6, 0] }}
            transition={
              dragging
                ? { type: "spring", stiffness: 300 }
                : { duration: 2.4, repeat: Infinity }
            }
          >
            <ImagePlus className="size-10 text-ink" strokeWidth={2.4} />
          </motion.span>
          <div>
            <p className="font-display text-xl font-extrabold">
              {dragging ? "Drop the pup here!" : "Drag & drop a dog photo"}
            </p>
            <p className="mt-1 text-sm font-semibold text-ink/60">
              or <span className="text-sky underline">browse your files</span>
            </p>
          </div>
          <div className="flex gap-1.5">
            {["JPG", "PNG", "WEBP"].map((f) => (
              <span
                key={f}
                className="rounded-md border-2 border-outline bg-cream px-2 py-0.5 font-pixel text-[0.55rem]"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </motion.button>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-xl border-3 border-destructive bg-destructive/10 px-3 py-2 text-center text-sm font-bold text-destructive"
        >
          {error}
        </motion.p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT.join(",")}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
