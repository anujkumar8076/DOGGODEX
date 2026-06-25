"use client";

import confetti from "canvas-confetti";

const BRAND = ["#E89F3D", "#5B8DEF", "#F2C078", "#A56BE0", "#4FB286", "#222222"];

function reducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** Celebratory two-cannon burst, brand-tinted. Used on a successful catch. */
export function celebrate() {
  if (reducedMotion()) return;
  const defaults = {
    spread: 70,
    startVelocity: 45,
    ticks: 220,
    gravity: 0.9,
    colors: BRAND,
    scalar: 1.1,
    zIndex: 100,
  };
  confetti({ ...defaults, particleCount: 80, origin: { x: 0.15, y: 0.75 } });
  confetti({ ...defaults, particleCount: 80, origin: { x: 0.85, y: 0.75 } });
  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 60,
      angle: 90,
      spread: 120,
      origin: { x: 0.5, y: 0.4 },
    });
  }, 180);
}

/** Extra sparkle reserved for shiny / legendary unlocks. */
export function shinyBurst() {
  if (reducedMotion()) return;
  const end = Date.now() + 900;
  const frame = () => {
    confetti({
      particleCount: 6,
      spread: 360,
      startVelocity: 22,
      gravity: 0.5,
      ticks: 120,
      colors: ["#fff", "#FFD700", "#5B8DEF", "#ff9a9e"],
      shapes: ["star"],
      scalar: 1.2,
      origin: { x: Math.random(), y: Math.random() * 0.5 },
      zIndex: 100,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
