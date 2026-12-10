import Image from "next/image";
import { Container } from "@/app/components/ui/Container";
import { Reveal } from "@/app/components/ui/Reveal";
import { Eyebrow } from "@/app/components/ui/Eyebrow";

export function Testimonial() {
  return (
    <section id="client-spotlight" className="relative scroll-mt-24 overflow-hidden border-t border-line py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 glow-accent opacity-50" aria-hidden="true" />
      <Container>
        <Reveal><Eyebrow index="05">Client spotlight</Eyebrow></Reveal>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative aspect-[5/4] overflow-hidden rounded-panel border border-line sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image src="/images/zaka-owner.png" alt="Owner of Zaka Engineering Container & Prefab at the company office" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-center" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 pt-20">
              <p className="text-sm font-medium text-white">Zaka Engineering Container &amp; Prefab</p>
              <p className="mt-1 text-xs text-white/75">Owner</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Website · Catalogue · Social media</p>
            <h2 className="mt-5 max-w-xl font-serif text-[clamp(2.8rem,5vw,5.6rem)] leading-[1.02] tracking-tight text-ink">A stronger digital home for Zaka Engineering.</h2>
            <p className="mt-7 max-w-xl text-lead text-ink-dim">We created Zaka Engineering&apos;s website and product catalogue and manage its social media presence. Each part helps customers explore its container and prefab solutions and connect with the team.</p>
            <a href="https://zakaengineeringcontainers.com/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-4 rounded-full border border-accent/50 px-6 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-canvas">Visit Zaka Engineering <span aria-hidden="true">↗</span></a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
