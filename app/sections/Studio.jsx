import { Container } from "@/app/components/ui/Container";
import { Button } from "@/app/components/ui/Button";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { Reveal } from "@/app/components/ui/Reveal";

const principles = [
  { title: "Vision", body: "A clear idea of what your digital product should achieve for the people using it." },
  { title: "Strategy", body: "Design and technical decisions shaped around your goals, content, and customers." },
  { title: "Workflow", body: "A practical path from discovery and prototypes through development and launch." },
  { title: "Craft & detail", body: "Careful typography, responsive layouts, motion, and reliable code in every release." },
];

export function Studio() {
  return (
    <section id="studio" className="scroll-mt-24 border-t border-line py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div>
        <Reveal>
          <Eyebrow index="04">About Us</Eyebrow>
          <h2 className="mt-5 max-w-md text-h2 text-gradient-ink">
            Intelligent products, built to ship
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-3xl text-lead text-ink-dim">
            We are a digital product agency combining strategy, design, and engineering to turn complex ideas into production-ready systems.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <Button href="#contact" variant="outline" className="mt-9">
            Get in touch
          </Button>
        </Reveal>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          {principles.map((principle, index) => <Reveal key={principle.title} delay={index * 0.08} className={index % 2 ? "sm:translate-y-9" : ""}><div className="group min-h-56 rounded-[1.5rem] border border-line bg-surface p-7 transition-[border-color,transform,background-color] duration-500 hover:-translate-y-2 hover:border-accent/50 hover:bg-accent/5"><span className="font-mono text-xs text-accent">0{index + 1} / 04</span><dt className="mt-9 text-2xl font-semibold text-ink">{principle.title}</dt><dd className="mt-3 text-sm leading-7 text-ink-dim">{principle.body}</dd></div></Reveal>)}
        </dl>
      </Container>
    </section>
  );
}
