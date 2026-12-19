import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Reveal } from "@/app/components/ui/Reveal";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { servicePages } from "@/app/data/agency";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Services & Expertise"
          title="Digital work that moves brands forward"
          lead="Explore our custom coded websites, ecommerce, 3D experiences, brand design, and digital marketing services."
        />

        <div className="[container-type:inline-size]"><ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-[8cqw] pb-8 [scrollbar-width:thin] [scrollbar-color:#00E6E6_#101820] sm:px-[18cqw] lg:px-[31cqw]">
          {servicePages.map((service, index) => (
            <li key={service.slug} className="w-[84cqw] shrink-0 snap-center sm:w-[64cqw] lg:w-[38cqw]">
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
        </ul></div>
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-ink-dim">01 / 07 <span className="ml-3 text-accent">← Drag or swipe to explore →</span></p>
      </Container>
    </section>
  );
}
