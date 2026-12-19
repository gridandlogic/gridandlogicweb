"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Reveal } from "@/app/components/ui/Reveal";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { servicePages } from "@/app/data/agency";

export function Services() {
  const zone = useRef(null);
  const sticky = useRef(null);
  const track = useRef(null);
  const [zoneHeight, setZoneHeight] = useState(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    let distance = 0;
    function measure() {
      if (!track.current || !sticky.current) return;
      distance = Math.max(0, track.current.scrollWidth - track.current.clientWidth);
      setZoneHeight(Math.ceil(distance + sticky.current.offsetHeight));
      sync();
    }
    function sync() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (!zone.current || !track.current) return;
        const progress = distance ? Math.max(0, Math.min(1, (112 - zone.current.getBoundingClientRect().top) / distance)) : 0;
        track.current.scrollLeft = progress * distance;
        setActive(Math.min(servicePages.length - 1, Math.round(progress * (servicePages.length - 1))));
      });
    }
    const resize = new ResizeObserver(measure);
    if (track.current) resize.observe(track.current);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", sync, { passive: true });
    measure();
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", sync);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="services" className="scroll-mt-24 py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Services & Expertise"
          title="Digital work that moves brands forward"
          lead="Explore our custom coded websites, ecommerce, 3D experiences, brand design, and digital marketing services."
        />

        <div ref={zone} style={zoneHeight ? { height: zoneHeight } : undefined}>
          <div ref={sticky} className="sticky top-28 [container-type:inline-size]">
            <ul ref={track} className="flex gap-5 overflow-x-auto px-[8cqw] py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-[18cqw] lg:px-[35cqw]" aria-label="Services, advanced by page scrolling">
          {servicePages.map((service, index) => (
            <li key={service.slug} className={`w-[84cqw] shrink-0 transition-[opacity,transform] duration-500 sm:w-[64cqw] lg:w-[30cqw] ${index === active ? "scale-100 rotate-0 opacity-100" : `scale-[0.94] opacity-65 ${index % 2 ? "rotate-1" : "-rotate-1"}`}`}>
              <Reveal delay={index * 0.08} className="h-full">
                <Card interactive className="group relative flex h-full min-h-[370px] flex-col overflow-hidden border border-line bg-surface p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_25px_70px_-40px_rgba(0,230,230,0.25)]">
                  <div className="pointer-events-none absolute inset-0 bg-gridlines-sm opacity-30" aria-hidden="true" />
                  <span className="relative font-mono text-xs tracking-[0.2em] text-accent">0{index + 1} / 07</span>
                  <h3 className="relative mb-4 mt-14 text-[clamp(1.45rem,2vw,2rem)] font-semibold leading-tight tracking-tight text-ink">{service.name}</h3>
                  <p className="relative mb-8 flex-1 text-sm leading-7 text-ink-dim">
                    {service.description}
                  </p>
                  <a href={`/services/${service.slug}/`} className="relative inline-flex min-h-11 items-center justify-between border-t border-line pt-3 text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:text-accent">
                    Explore service <span className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true">↗</span>
                  </a>
                </Card>
              </Reveal>
            </li>
          ))}
            </ul>
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest text-ink-dim"><span>{String(active + 1).padStart(2, "0")} / {String(servicePages.length).padStart(2, "0")}</span><div className="h-0.5 flex-1 bg-line"><div className="h-full bg-accent transition-[width] duration-150" style={{ width: `${((active + 1) / servicePages.length) * 100}%` }} /></div><span className="hidden text-accent sm:inline">Scroll down to explore ↓</span></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
