"use client";

import { toPng } from "html-to-image";

/** Render a DOM node (the card) to a high-DPI PNG data URL. */
export async function nodeToPng(node: HTMLElement): Promise<string> {
  return toPng(node, {
    pixelRatio: 2.5,
    cacheBust: true,
    // Filter out any live foil canvas overlays that don't serialize cleanly.
    filter: (el) =>
      !(el instanceof HTMLElement && el.dataset.noExport === "true"),
  });
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export async function downloadCardPng(node: HTMLElement, breed: string) {
  const dataUrl = await nodeToPng(node);
  const safe = breed.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  downloadDataUrl(dataUrl, `doggodex-${safe}.png`);
}
