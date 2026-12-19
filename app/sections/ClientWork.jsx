import Image from "next/image";
import Link from "next/link";
import { Container } from "@/app/components/ui/Container";
import { Reveal } from "@/app/components/ui/Reveal";

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/zakengineeringcontainersprefab/" },
  { label: "Facebook", href: "https://www.facebook.com/share/1NKJbN8jz3/" },
];
const evLinks = [
  { label: "Instagram", href: "https://www.instagram.com/evtechologies/" },
  { label: "Facebook", href: "https://www.facebook.com/evtechologies" },
  { label: "YouTube", href: "https://www.youtube.com/@evtechologies" },
  { label: "TikTok", href: "https://www.tiktok.com/@evtechologies" },
];

function ExternalLinks({ links }) {
  return <div className="flex flex-wrap gap-2">{links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-xs font-medium text-ink transition-[border-color,background-color,color] hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:border-accent">{link.label} <span className="ml-2" aria-hidden="true">↗</span></a>)}</div>;
}

export function ClientWork() {
  return <section id="website-clients" className="scroll-mt-24 border-t border-line py-24 lg:py-32">
    <Container>
      <Reveal><p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">03 / Selected work</p><div className="mt-5 flex flex-wrap items-end justify-between gap-6"><h2 className="max-w-3xl font-serif text-[clamp(3rem,6vw,6.5rem)] leading-[0.98] tracking-tight text-ink">The work speaks <em className="font-normal text-accent">for itself.</em></h2><p className="max-w-sm text-sm leading-7 text-ink-dim">Websites, catalogues and ongoing digital work for brands with something to build.</p></div></Reveal>

      <div className="mt-14 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <Reveal className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/50">
          <Link href="/work/zaka-engineering/" className="relative block aspect-[16/10] overflow-hidden bg-panel"><Image src="/assets/zaka.webp" alt="Zaka Engineering website showing a modern container home" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]" /><span className="absolute right-5 top-5 rounded-full bg-canvas/90 px-3 py-1.5 font-mono text-xs text-ink backdrop-blur">LIVE WEBSITE ↗</span></Link>
          <div className="flex flex-1 flex-col p-6 sm:p-9"><p className="font-mono text-xs uppercase tracking-widest text-accent">Website · Catalogue · Social</p><h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Zaka Engineering</h3><p className="mt-3 max-w-xl text-sm leading-7 text-ink-dim">A clearer digital home for container and prefab spaces, with project collections, service pages and downloadable catalogues.</p><div className="mt-auto flex flex-wrap gap-5 pt-7"><Link href="/work/zaka-engineering/" className="text-sm font-medium text-accent hover:underline">View the project ↗</Link><a href="https://zakaengineeringcontainers.com/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ink hover:text-accent">Visit live site ↗</a></div></div>
        </article></Reveal>
        <Reveal delay={0.08} className="h-full"><article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/50">
          <div className="relative flex min-h-64 flex-1 items-center justify-center overflow-hidden bg-black p-7"><Image src="/assets/ev-tech-logo.png" alt="EV Tech logo" width={1080} height={1080} sizes="(max-width: 1024px) 90vw, 35vw" className="h-64 w-full object-contain transition-transform duration-700 group-hover:scale-105" /><span className="absolute left-6 top-6 rounded-full border border-white/25 bg-black/70 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-white">In development</span></div>
          <div className="p-6 sm:p-8"><p className="font-mono text-xs uppercase tracking-widest text-accent">Website · Social media</p><h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink">EV Tech</h3><p className="mt-3 text-sm leading-7 text-ink-dim">Website work is underway while we build the brand’s presence across its social channels.</p><div className="mt-6"><ExternalLinks links={evLinks} /></div></div>
        </article></Reveal>
      </div>

      <div className="mt-24 grid gap-5 lg:grid-cols-3">
        <Reveal className="h-full"><article id="catalog-clients" className="flex h-full scroll-mt-28 flex-col rounded-[1.5rem] border border-line bg-surface p-7 transition-colors hover:border-accent/50"><span className="font-mono text-xs text-accent">01 / CATALOGUES</span><h3 className="mt-10 text-2xl font-semibold text-ink">A range worth exploring.</h3><p className="mt-4 flex-1 text-sm leading-7 text-ink-dim">For Zaka Engineering, we organized container and prefab concepts into a catalogue people can browse and share.</p><div className="mt-8"><ExternalLinks links={[{ label: "Explore catalogues", href: "https://zakaengineeringcontainers.com/downloads" }]} /></div></article></Reveal>
        <Reveal delay={0.08} className="h-full"><article id="social-clients" className="flex h-full scroll-mt-28 flex-col rounded-[1.5rem] border border-line bg-surface p-7 transition-colors hover:border-accent/50"><span className="font-mono text-xs text-accent">02 / SOCIAL</span><h3 className="mt-10 text-2xl font-semibold text-ink">A consistent presence.</h3><p className="mt-4 flex-1 text-sm leading-7 text-ink-dim">Content planning and social media management connected to Zaka Engineering’s website and catalogue work.</p><div className="mt-8"><ExternalLinks links={socialLinks} /></div></article></Reveal>
        <Reveal delay={0.16} className="h-full"><article id="international-work" className="flex h-full scroll-mt-28 flex-col rounded-[1.5rem] border border-line bg-surface p-7 transition-colors hover:border-accent/50"><span className="font-mono text-xs text-accent">03 / INTERNATIONAL</span><div className="relative mt-7 size-24 overflow-hidden rounded-2xl border border-line bg-black"><Image src="/assets/custom-rigs-uae-logo.png" alt="Custom Rigs UAE logo" fill sizes="96px" className="object-contain" /></div><h3 className="mt-5 text-2xl font-semibold text-ink">Custom Rigs UAE</h3><p className="mt-4 flex-1 text-sm leading-7 text-ink-dim">Part of our international client work. Explore the brand’s public channels.</p><div className="mt-8"><ExternalLinks links={[{ label: "Facebook", href: "https://www.facebook.com/customrigsuae" }, { label: "Instagram", href: "https://www.instagram.com/customrigsuae" }]} /></div></article></Reveal>
      </div>
    </Container>
  </section>;
}
