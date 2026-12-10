"use client";

import dynamic from "next/dynamic";
import { Container } from "@/app/components/ui/Container";

const SceneModel = dynamic(() => import("@/app/components/visual/SceneModel"), { ssr: false });

export function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24 px-3 pt-24 sm:px-5 lg:pt-26">
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_80%_48%,#0b4a4c_0%,#073039_28%,#071827_58%,#090d1d_100%)]">
        <div className="pointer-events-none absolute inset-0 bg-gridlines opacity-30" aria-hidden="true" />
        <Container className="relative grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:py-24">
          <div className="relative z-10 max-w-[650px]">
            <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.15em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_#00e6e6]" />
              Website development, ecommerce &amp; 3D configurators
            </p>
            <h1 className="max-w-[700px] font-serif text-[clamp(3.4rem,6.4vw,7.3rem)] leading-[0.98] tracking-[-0.065em] text-[#f1f2ea]">
              Website development &amp; 3D product <em className="font-normal text-[#77f2dc]">configurators.</em>
            </h1>
            <p className="mt-8 max-w-[520px] text-base leading-8 text-white/70 sm:text-lg">
              Grid &amp; Logic builds websites, product catalogues, and interactive 3D experiences. We also manage social media for brands in Pakistan and around the world.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex min-h-12 items-center gap-8 rounded-full bg-[#c5fff0] px-6 text-sm font-semibold text-[#071b20] transition-transform hover:-translate-y-0.5">Tell us about your project <span aria-hidden="true">↗</span></a>
              <a href="#samples" className="inline-flex min-h-12 items-center gap-6 px-2 text-sm text-white/85 hover:text-white">Explore our samples <span aria-hidden="true">↗</span></a>
            </div>
            <p className="mt-12 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/45">Independent studio. Working worldwide.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
            <div className="relative aspect-[1.05] w-full overflow-hidden rounded-[1.6rem] border border-white/15 bg-[radial-gradient(circle_at_50%_45%,#21535b,#0c2630_56%,#07151e)] shadow-[0_35px_100px_rgba(0,0,0,.32)] lg:rotate-[3deg]">
              <div className="pointer-events-none absolute inset-0 bg-gridlines opacity-45" aria-hidden="true" />
              <div className="absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between border-b border-white/10 px-5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#b9e8de]">
                <span className="flex gap-1.5" aria-hidden="true"><i className="h-1.5 w-1.5 rounded-full bg-[#67b0ad]" /><i className="h-1.5 w-1.5 rounded-full bg-[#67b0ad]" /><i className="h-1.5 w-1.5 rounded-full bg-[#67b0ad]" /></span>
                <span>Grid &amp; Logic / digital craft</span><span aria-hidden="true">↗</span>
              </div>
              <SceneModel kind="studio" label="Animated 3D website and graphic design concept" className="absolute inset-0 top-11" />
              <div className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-white/15 bg-[#07151bcc] px-3 py-2 font-mono text-[0.6rem] uppercase tracking-widest text-[#b9e8de]">Web design · graphics · digital experiences</div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
