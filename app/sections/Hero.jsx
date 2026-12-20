"use client";

import dynamic from "next/dynamic";
import { Container } from "@/app/components/ui/Container";

const HeroCube = dynamic(() => import("@/app/components/visual/HeroCube"), { ssr: false });

export function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24 px-3 pt-24 sm:px-5 lg:pt-26">
      <div className="hero-brand-surface relative overflow-hidden rounded-[1.5rem] border border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-gridlines opacity-20" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-8 left-1/2 w-max -translate-x-1/2 select-none font-black text-[clamp(7rem,22vw,26rem)] leading-none tracking-[-0.1em] text-accent/[0.045]" aria-hidden="true">G&amp;L</div>
        <Container className="relative grid min-w-0 grid-cols-1 items-center gap-6 py-14 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-0 lg:py-10">
          <div className="relative z-10 min-w-0 max-w-[650px]">
            <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_#00e6e6]" />
              Website development, ecommerce &amp; 3D configurators
            </p>
            <h1 className="max-w-[700px] font-serif text-[clamp(2.5rem,4.4vw,5.9rem)] leading-[1.01] tracking-[-0.06em] text-[#E9F2F3]">
              Website development &amp; 3D experiences <em className="font-normal text-accent">made to move.</em>
            </h1>
            <p className="mt-5 max-w-[520px] text-base leading-7 text-[#E9F2F3]/70 sm:text-lg">
              Grid &amp; Logic designs and codes custom websites, online stores, and interactive 3D experiences for brands around the world.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex min-h-12 items-center gap-8 rounded-full bg-accent px-6 text-sm font-semibold text-[#05070B] transition-transform hover:-translate-y-0.5">Tell us about your project <span aria-hidden="true">↗</span></a>
              <a href="#samples" className="inline-flex min-h-12 items-center gap-6 px-2 text-sm text-[#E9F2F3]/85 hover:text-[#E9F2F3]">Explore our samples <span aria-hidden="true">↗</span></a>
            </div>
            <p className="mt-8 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/45">Remote digital agency operating from <a href="/karachi/" className="underline decoration-accent/50 underline-offset-4 hover:text-accent">Karachi, Pakistan</a>. Working worldwide.</p>
          </div>
          <div className="relative mx-auto min-w-0 w-full max-w-[650px] lg:ml-auto">
            <div className="pointer-events-none absolute inset-[15%] rounded-full bg-accent/20 blur-[85px]" aria-hidden="true" />
            <div className="relative aspect-[1.05] w-full min-h-[310px] sm:aspect-square lg:aspect-auto lg:h-[min(520px,calc(100svh-12rem))]">
              <HeroCube />
            </div>
            <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.23em] text-white/45">Form follows possibility</p>
          </div>
        </Container>
      </div>
    </section>
  );
}
