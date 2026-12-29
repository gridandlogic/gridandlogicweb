"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Container } from "@/app/components/ui/Container";

const samples = [
  { category: "Sneaker ecommerce", name: "Bro’s Shoes", href: "https://bros-shoes.gridandlogic.com/", image: "/samples/bros-shoes.webp" },
  { category: "Fashion storefront", name: "Forme Clothing", href: "https://clothing.gridandlogic.com/", image: "/samples/clothing-sample.webp" },
  { category: "Healthcare website", name: "Dental Clinic", href: "https://dental-clinic.gridandlogic.com/", image: "/samples/dental-clinic.webp" },
  { category: "Lighting configurator", name: "Lighting", href: "https://lights.gridandlogic.com/", image: "/samples/lights.webp" },
  { category: "Fragrance sample", name: "Perfume", href: "https://perfume.gridandlogic.com/", image: "/samples/perfume.webp" },
  { category: "Accessories sample", name: "Wallets", href: "https://wallets.gridandlogic.com/", image: "/samples/wallets.webp" },
  { category: "Jewelry sample", name: "Jewelry", href: "https://jewelry.gridandlogic.com/", image: "/samples/jewelry.webp" },
  { category: "Watches sample", name: "Watches", href: "https://watches.gridandlogic.com/", image: "/samples/watches.webp" },
];

const slides = [...samples.slice(-2), ...samples, ...samples.slice(0, 2)];
const logicalIndex = (position) => (position - 2 + samples.length) % samples.length;

function centerSlide(track, position, animate = false) {
  const card = track?.children[position];
  if (!card) return;
  track.scrollTo({
    left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
    behavior: animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant",
  });
}

export function Samples() {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const resetTimer = useRef(null);
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);
  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) goTo(activeRef.current + 1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [inView, paused]);
  useLayoutEffect(() => {
    const element = track.current;
    const align = () => centerSlide(element, activeRef.current + 2);
    align();
    const observer = new ResizeObserver(align);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function goTo(index) {
    window.clearTimeout(resetTimer.current);
    centerSlide(track.current, index + 2, true);
  }

  function updateActive() {
    const element = track.current;
    if (!element) return;
    const stride = element.children[1].offsetLeft - element.children[0].offsetLeft;
    const position = Math.round((element.scrollLeft + (element.clientWidth - element.children[0].offsetWidth) / 2) / stride);
    const index = logicalIndex(position);
    activeRef.current = index;
    setActive(index);
    window.clearTimeout(resetTimer.current);
    if (position !== index + 2) {
      resetTimer.current = window.setTimeout(() => centerSlide(track.current, index + 2), 140);
    }
  }
  return (
    <section ref={sectionRef} id="samples" onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} className="scroll-mt-24 overflow-hidden border-t border-line py-24 lg:py-32">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 / Explore the possibilities</p>
        <div className="mb-10 mt-5 flex flex-wrap items-end justify-between gap-6">
          <div><h2 className="font-serif text-[clamp(2.7rem,5vw,5rem)] leading-none tracking-tight text-ink">Your industry.<br /><em className="font-normal text-accent">A fresh perspective.</em></h2><p className="mt-5 max-w-2xl text-ink-dim">Explore live website samples and product experiences from Grid &amp; Logic.</p></div>
          <a href="#configurator-preview" className="text-sm text-accent hover:underline">Interactive 3D demos ↗</a>
        </div>
        <div className="[container-type:inline-size]"><div ref={track} onScroll={updateActive} className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Website samples">
          {slides.map((sample, index) => <a key={`${sample.href}-${index}`} href={sample.href} target="_blank" rel="noopener noreferrer" aria-hidden={index < 2 || index >= samples.length + 2 ? "true" : undefined} tabIndex={index < 2 || index >= samples.length + 2 ? -1 : undefined} aria-label={`Open ${sample.name} sample in a new tab`} className="group relative block w-[84cqw] shrink-0 snap-center overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-[border-color,transform] duration-500 hover:border-accent/60 focus-visible:border-accent sm:w-[72cqw] lg:w-[62cqw]">
            <div className="relative aspect-[16/10] overflow-hidden bg-panel">
              <Image src={sample.image} alt={`${sample.name} sample website preview`} fill sizes="(max-width: 640px) 88vw, (max-width: 1024px) 72vw, 62vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]" />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/25 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10"><span className="rounded-full border border-ink/30 bg-canvas/70 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wider text-ink backdrop-blur">{sample.category}</span><div className="mt-5 flex items-end justify-between gap-4"><h3 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{sample.name}</h3><span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-xl text-canvas transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true">↗</span></div></div>
              <span className="absolute right-6 top-6 rounded-full border border-ink/30 bg-canvas/70 px-3 py-1 font-mono text-xs text-ink backdrop-blur">{String(logicalIndex(index) + 1).padStart(2, "0")} / {String(samples.length).padStart(2, "0")}</span>
            </div>
          </a>)}
        </div></div>
        <div className="mt-3 flex items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2" aria-label="Choose a sample">{samples.map((sample, index) => <button key={sample.href} type="button" onClick={() => goTo(index)} aria-label={`Show ${sample.name}`} aria-current={active === index ? "true" : undefined} className={`h-2 rounded-full transition-[width,background-color] duration-300 ${active === index ? "w-9 bg-accent" : "w-2 bg-ink-faint hover:bg-ink"}`} />)}</div>
          <div className="flex gap-2"><button type="button" onClick={() => goTo(active - 1)} aria-label="Previous sample" className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent">←</button><button type="button" onClick={() => goTo(active + 1)} aria-label="Next sample" className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent">→</button></div>
        </div>
        <div className="sample-marquee mt-8 overflow-hidden" aria-label="Sample previews"><div className="sample-marquee-track flex w-max gap-3">{[...samples, ...samples].map((sample, index) => <button key={`${sample.href}-${index}`} type="button" onClick={() => goTo(index % samples.length)} aria-label={`Show ${sample.name}`} className={`relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-[border-color,opacity] sm:w-36 ${active === index % samples.length ? "border-accent opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}><Image src={sample.image} alt="" fill sizes="144px" className="object-cover object-top" /></button>)}</div></div>
      </Container>
    </section>
  );
}
