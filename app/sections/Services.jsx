import Image from "next/image";
import { Container } from "@/app/components/ui/Container";
import { Card } from "@/app/components/ui/Card";
import { Button } from "@/app/components/ui/Button";
import { Reveal } from "@/app/components/ui/Reveal";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { site } from "@/app/data/site";

const services = [
  {
    title: "Website Development",
    description: "Business websites and online stores designed to explain an offer clearly and help customers take action.",
    link: "#website-clients",
  },
  {
    title: "Catalog Design",
    description: "Product and service catalogs that make a brand’s range easy to browse and understand.",
    link: "#catalog-clients",
  },
  {
    title: "Social Media Management",
    description: "Content planning, creative production and channel management for a consistent brand presence.",
    link: "#social-clients",
  },
  {
    title: "3D Product Experiences",
    description: "Interactive configurators and product experiences that make choices easier to explore.",
    link: "#samples",
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 lg:py-32">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Services & Expertise"
          title="Digital work that moves brands forward"
          lead="From a new website to ongoing social content, each service connects design with a clear business purpose."
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <li key={service.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <Card interactive className="flex h-full flex-col p-6 border border-line bg-surface hover:border-accent/50 transition-colors">
                  <h3 className="text-h3 text-ink mb-3">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-dim mb-6 flex-1">
                    {service.description}
                  </p>

                  <Button 
                    href={service.link} 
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
