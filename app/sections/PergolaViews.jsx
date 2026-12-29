"use client";

import Image from "next/image";
import { useState } from "react";

const views = [
  ["Front", "02-Front"], ["Right", "03-Right"],
  ["Rear", "04-Rear"], ["Left", "05-Left"],
  ["Roof open", "09-Louvres-open"], ["Roof closed", "08-Louvres-closed"],
  ["Night", "22-Night"], ["Compare", "37-Compare"],
];

export function PergolaViews() {
  const [view, choose] = useState(views[0]);
  return (
    <div className="bg-surface p-3 sm:p-5">
      <p className="mb-3 flex justify-between gap-2 text-sm text-ink">
        Pergola Studio <span className="text-accent" aria-live="polite">{view[0]}</span>
      </p>
      <div className="relative aspect-[2.35] overflow-hidden rounded-lg bg-panel">
        <Image key={view[1]} src={`/samples/${view[1]}.jpg`} alt={`Pergola Studio screenshot — ${view[0]}`} fill sizes="(min-width: 900px) 560px, 94vw" className="object-contain motion-safe:animate-[modelEntry_300ms_ease-out]" />
      </div>
      <div role="group" aria-label="Pergola feature screenshots" className="mt-3 grid grid-cols-4 gap-1.5">
        {views.map(item => (
          <button key={item[1]} type="button" aria-pressed={item === view} onClick={() => choose(item)}
            className="min-h-10 cursor-pointer rounded-md border border-line px-1 text-xs text-ink-dim transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:text-accent">
            {item[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
