"use client";

import { useState } from "react";
import { Container } from "@/app/components/ui/Container";

const demos = [
  ["Container", "Container Studio", "Explore the layout, change the roof and compare exterior finishes.", "https://container.gridandlogic.com/?studio=family&view=exterior"],
  ["Pergola", "Pergola Studio", "Orbit the frame, open the louvres or switch to a night view.", "https://pergola.gridandlogic.com/"],
  ["Sofa", "Marlow sofa", "Compare upholstery and finishes on a single modular sofa.", "https://sofa.gridandlogic.com/studio?model=marlow&finish=boucle"],
];

export default function Showcase() {
  const [selected, select] = useState(0);
  const [, name, detail, url] = demos[selected];
  return (
    <section id="configurator-preview" className="scroll-mt-24 border-y border-line bg-canvas py-16 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6 pb-7">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">Live 3D configurators</p>
            <h2 className="text-4xl font-semibold tracking-tight text-ink md:text-6xl">Design it in 3D.</h2>
          </div>
          <div role="group" aria-label="Choose a model" className="flex rounded-full border border-line p-1">
            {demos.map(([label], i) => (
              <button key={label} type="button" aria-pressed={i === selected} onClick={() => select(i)}
                className="min-h-11 cursor-pointer rounded-full px-3 text-sm text-ink transition-colors hover:bg-white/10 aria-pressed:bg-accent aria-pressed:text-canvas sm:px-6">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface [perspective:1400px]">
          <iframe key={url} title={name + " interactive 3D preview"} src={url} loading="lazy" allowFullScreen
            className="block h-[clamp(520px,70svh,840px)] w-full border-0 motion-safe:animate-[modelEntry_650ms_ease-out]" />
          <div className="flex flex-wrap items-center justify-between gap-5 p-6">
            <div aria-live="polite">
              <h3 className="text-2xl font-medium text-ink">{name}</h3>
              <p className="mt-1 text-sm text-ink-dim">{detail}</p>
            </div>
            <a className="rounded-full bg-accent px-6 py-3 font-semibold !text-canvas" href={url} target="_blank" rel="noopener noreferrer">Open full studio ↗</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
