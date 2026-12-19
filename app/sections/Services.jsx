import Image from "next/image";
import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Button } from "@/app/components/ui/Button";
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

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((service, index) => (
            <li key={service.slug}>
              <Reveal delay={index * 0.08} className="h-full">
                <Card interactive className="flex h-full flex-col p-6 border border-line bg-surface hover:border-accent/50 transition-colors">
                  <h3 className="text-h3 text-ink mb-3">{service.name}</h3>
                  <p className="text-sm leading-relaxed text-ink-dim mb-6 flex-1">
                    {service.description}
                  </p>

                  <Button 
                    href={`/services/${service.slug}/`}
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                  >
                    Learn more
                  </Button>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
