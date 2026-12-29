"use client";

import { PergolaViews } from "./PergolaViews";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/app/components/ui/Container";

const demos = [
  { name: "Container home", image: "family-concept.png", detail: "Floor plans, roofs and exterior finishes", url: "https://container.gridandlogic.com/?studio=family&view=exterior" },
  { name: "Pergola", image: "Pergola-Studio-pool.png", detail: "Louvres, lighting and garden views", url: "https://pergola.gridandlogic.com/" },
  { name: "Marlow sofa", image: "marlow-hero.webp", detail: "Upholstery, textures and finishes", url: "https://sofa.gridandlogic.com/studio?model=marlow&finish=boucle" },
];

function openOnSmallScreen(url) {
  if (!window.matchMedia("(max-width: 767px), (max-height: 500px)").matches) return false;
  window.open(url, "_blank", "noopener,noreferrer");
  return true;
}

export default function Showcase() {
  const [active, select] = useState(null);
  const [showLive, setShowLive] = useState(false);
  const viewer = useRef(null);
  useEffect(() => {
    if (active) viewer.current.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [active]);
  return (
    <section id="configurator-preview" className="scroll-mt-20 py-10 lg:py-14">
      <Container>
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">Live configurators</p>
        <h2 className="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">Design it in 3D.</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {demos.map(demo => (
            <button key={demo.name} type="button" aria-expanded={active === demo} aria-controls="studio-view"
              onClick={() => {
                if (demo.name !== "Pergola" && openOnSmallScreen(demo.url)) return;
                setShowLive(false);
                select(active === demo ? null : demo);
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors hover:border-accent aria-expanded:border-accent">
              <span className="relative block aspect-[16/9] w-full overflow-hidden">
                <Image src={"/samples/" + demo.image} alt="" fill sizes="(min-width: 640px) 350px, 95vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </span>
              <span className="flex w-full flex-1 flex-col p-4">
                <span className="text-xl font-semibold tracking-tight text-ink">{demo.name}</span>
                <span className="mb-4 mt-1 text-sm text-ink-dim">{demo.detail}</span>
                <span className="mt-auto flex items-center justify-between text-sm font-medium text-accent">
                  {active === demo ? "Close preview" : demo.name === "Pergola" ? "Explore features" : "Try live demo"}<span aria-hidden="true">{active === demo ? "−" : "↓"}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
        <div ref={viewer} id="studio-view" className="[perspective:1400px]">
          {active && (
            <div key={active.url} className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface motion-safe:animate-[modelEntry_450ms_ease-out]">
              <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <a className="text-accent hover:underline" href={active.url} target="_blank" rel="noopener noreferrer">Open {active.name} studio ↗</a>
                <button type="button" className="cursor-pointer rounded-full border border-line px-4 py-2 hover:border-accent" onClick={() => select(null)}>Close ×</button>
              </div>
              {active.name === "Pergola" && !showLive ? (
                <div className="mx-auto max-w-3xl pb-5 text-center">
                  <PergolaViews />
                  <button type="button" className="cursor-pointer rounded-full bg-accent px-5 py-3 text-sm font-semibold text-canvas" onClick={() => { if (!openOnSmallScreen(active.url)) setShowLive(true); }}>Try live demo ↗</button>
                </div>
              ) : <iframe title={active.name + " interactive 3D preview"} src={active.url} allowFullScreen className="block h-[clamp(400px,56svh,560px)] w-full border-0" />}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
