import { Container } from "@/app/components/ui/Container";
import { Reveal } from "@/app/components/ui/Reveal";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
import { ModelVisual } from "@/app/components/visual/ModelVisual";

const groups = [
  {
    id: "website-clients",
    eyebrow: "Website development",
    title: "Websites made for real businesses",
    lead: "Clear, useful websites that help customers understand a brand and take the next step.",
    clients: [
      {
        name: "Zaka Engineering Containers & Prefab",
        model: "house",
        status: "Live website",
        description: "We created Zaka Engineering’s website for its container and prefab solutions, including service pages and design collections.",
        links: [{ label: "Visit website", href: "https://zakaengineeringcontainers.com/" }],
      },
      {
        name: "EV Tech",
        model: "bike",
        status: "In progress",
        description: "We recently started work on EV Tech’s website. The project is underway.",
        links: [{ label: "EV Tech on Instagram", href: "https://www.instagram.com/evtechologies/" }],
      },
    ],
  },
  {
    id: "catalog-clients",
    eyebrow: "Catalog design",
    title: "Catalogs that make the range clear",
    lead: "Thoughtful layouts and product information that make it easier to explore options.",
    clients: [
      {
        name: "Zaka Engineering Containers & Prefab",
        status: "Published catalog",
        description: "We created a catalog for Zaka Engineering’s container and prefab design collection, including residential and workspace concepts.",
        links: [{ label: "Explore the catalogs", href: "https://zakaengineeringcontainers.com/downloads" }],
      },
    ],
  },
  {
    id: "social-clients",
    eyebrow: "Social media management & digital marketing",
    title: "An active, consistent brand presence",
    lead: "Content planning, creative work and channel management connected to each brand’s wider digital presence.",
    clients: [
      {
        name: "Zaka Engineering Containers & Prefab",
        status: "Ongoing management",
        description: "We manage Zaka Engineering’s social media alongside its website and catalog work.",
        links: [
          { label: "Instagram", href: "https://www.instagram.com/zakengineeringcontainersprefab/" },
          { label: "Facebook", href: "https://www.facebook.com/share/1NKJbN8jz3/" },
        ],
      },
      {
        name: "EV Tech",
        status: "Recently started",
        description: "We recently started managing EV Tech’s social media while its website work continues.",
        links: [
          { label: "Instagram", href: "https://www.instagram.com/evtechologies/" },
          { label: "Facebook", href: "https://www.facebook.com/evtechologies" },
          { label: "YouTube", href: "https://www.youtube.com/@evtechologies" },
          { label: "TikTok", href: "https://www.tiktok.com/@evtechologies" },
        ],
      },
    ],
  },
  {
    id: "international-work",
    eyebrow: "Working internationally",
    title: "Creative work across borders",
    lead: "Our remote team also works with brands outside Pakistan.",
    clients: [
      {
        name: "Custom Rigs UAE",
        model: "pc",
        status: "UAE client",
        description: "Part of our international client work. Explore the brand’s public channels.",
        links: [
          { label: "Facebook", href: "https://www.facebook.com/customrigsuae" },
          { label: "Instagram", href: "https://www.instagram.com/customrigsuae" },
        ],
      },
    ],
  },
];

export function ClientWork() {
  return groups.map((group) => (
    <section key={group.id} id={group.id} className="scroll-mt-24 border-t border-line py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow={group.eyebrow}
          title={group.title}
          lead={group.lead}
        />
        {group.id === "social-clients" ? (
          <ul className="grid gap-5 md:grid-cols-2">
            {group.clients.map((client, index) => (
              <Reveal key={client.name} as="li" delay={index * 0.1} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_22px_60px_-35px_rgba(0,230,230,0.25)] sm:p-9">
                  <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.12em] text-accent">0{index + 1} / SOCIAL</span>
                    <span className="rounded-full border border-accent/25 bg-accent/5 px-3 py-1.5 text-xs text-accent">{client.status}</span>
                  </div>
                  <div className="relative mt-14">
                    <h3 className="max-w-sm text-h3 text-ink">{client.name}</h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-dim">{client.description}</p>
                  </div>
                  <div className="relative mt-auto flex flex-wrap gap-2 pt-10">
                    {client.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:border-accent">
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
        <ul className="border-b border-line">
          {group.clients.map((client, index) => (
            <li key={client.name} className={`grid gap-5 border-t border-line py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8 lg:py-10 ${client.model ? "lg:grid-cols-[9rem_minmax(0,1fr)_minmax(250px,390px)]" : ""}`}>
              <Reveal delay={index * 0.06}>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{client.status}</span>
              </Reveal>
              <Reveal delay={index * 0.06 + 0.06}>
                <h3 className="text-h3 text-ink">{client.name}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-dim">{client.description}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                  {client.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </Reveal>
              {client.model ? <Reveal delay={index * 0.06 + 0.12}><ModelVisual kind={client.model} /></Reveal> : null}
            </li>
          ))}
        </ul>
        )}
      </Container>
    </section>
  ));
}
