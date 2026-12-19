import Image from "next/image";
import Link from "next/link";
import { Container } from "@/app/components/ui/Container";
import { Reveal } from "@/app/components/ui/Reveal";

const featured = [
  {
    number: "01",
    label: "Creative agency website",
    name: "Xach Media",
    description: "A clear digital home for a creative team, designed around its services and project enquiries.",
    image: "/assets/xach-media.webp",
    href: "/work/xach-media/",
  },
  {
    number: "02",
    label: "Website · catalogue · social",
    name: "Zaka Engineering",
    description: "One connected presence for a container and prefab business, from its website to its catalogue and channels.",
    image: "/assets/zaka.webp",
    href: "/work/zaka-engineering/",
  },
];

export function FeaturedShowcase() {
  return (
    <section id="featured-work" className="featured-showcase scroll-mt-24 border-t border-line py-20 lg:py-28" aria-labelledby="featured-work-title">
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Selected collaborations / 2026</p>
            <h2 id="featured-work-title" className="mt-5 max-w-4xl font-serif text-[clamp(3.2rem,7vw,7rem)] leading-[0.98] tracking-[-0.065em] text-ink">Made to work.<br /><em className="font-normal text-accent">Made to matter.</em></h2>
          </div>
          <Link href="/work/" className="mb-2 inline-flex min-h-11 items-center gap-5 self-start border-b border-accent pb-1 text-sm font-medium text-ink transition-[gap,color] duration-300 hover:gap-8 hover:text-accent lg:self-auto">View all work <span aria-hidden="true">↗</span></Link>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-7">
          {featured.map((project, index) => (
            <Reveal key={project.href} delay={index * 0.1}>
              <Link href={project.href} className="featured-project group block overflow-hidden rounded-[1.5rem] border border-line bg-surface focus-visible:border-accent">
                <div className="relative aspect-[1.45] overflow-hidden bg-panel">
                  <Image src={project.image} alt={`${project.name} website preview`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-canvas/80 px-4 py-2 font-mono text-xs text-ink backdrop-blur-md">{project.number} / FEATURED</span>
                </div>
                <div className="grid gap-5 p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{project.label}</p>
                    <h3 className="mt-3 text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-tight tracking-tight text-ink">{project.name}</h3>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-ink-dim">{project.description}</p>
                  </div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-xl text-accent transition-[transform,background-color,color] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-accent group-hover:text-canvas" aria-hidden="true">↗</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
