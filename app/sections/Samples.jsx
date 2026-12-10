import Image from "next/image";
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

export function Samples() {
  return (
    <section id="samples" className="scroll-mt-24 border-t border-line py-24 lg:py-32">
      <Container>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 / Explore the possibilities</p>
        <div className="mt-5 mb-10 flex flex-wrap items-end justify-between gap-6">
          <div><h2 className="font-serif text-[clamp(2.7rem,5vw,5rem)] leading-none tracking-tight text-ink">Your industry.<br /><em className="font-normal text-accent">A fresh perspective.</em></h2><p className="mt-5 max-w-2xl text-ink-dim">Explore live website samples and product experiences from Grid &amp; Logic.</p></div>
          <a href="#website-clients" className="text-sm text-accent hover:underline">Explore client projects ↗</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {samples.map((sample) => (
            <a key={sample.href} href={sample.href} target="_blank" rel="noopener noreferrer" className="group overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/60">
              <div className="relative aspect-[4/3] overflow-hidden bg-panel">
                <Image src={sample.image} alt={`${sample.name} sample website preview`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="flex items-end justify-between gap-3 p-5"><div><p className="font-mono text-[0.65rem] uppercase tracking-widest text-accent">{sample.category}</p><h3 className="mt-1 text-xl font-medium text-ink">{sample.name}</h3></div><span className="text-lg text-ink-dim group-hover:text-accent" aria-hidden="true">↗</span></div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
