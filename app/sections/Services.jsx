"use client";

import { PergolaViews } from "./PergolaViews";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Container } from "@/app/components/ui/Container";
import { servicePages } from "@/app/data/agency";

const goals = [
  ["web-development", "Build or redesign a website", "dental-clinic.webp", "Help visitors understand your services, find answers and book an appointment or request a quote."],
  ["ecommerce", "Sell products online", "clothing-sample.webp", "Take shoppers from browsing your collection to selecting a size, adding to their cart and checking out."],
  ["3d-configurators", "Let customers customise products", "02-Front.jpg", "Let buyers rotate a product, compare finishes and preview their choices before asking for a price."],
  ["product-management-software", "Track products and stock", null, "Manage sizes, colours, prices and stock counts in one place. See which variants need reordering."],
  ["school-management-software", "Manage a school", "school-dashboard.png", "Give teachers an attendance register and give office staff tools for admissions, fees and results."],
  ["catalogue-design", "Create a product catalogue", "lights.webp", "Turn product photos, specifications and options into a catalogue buyers can browse or download."],
  ["branding", "Design a brand identity", "perfume.webp", "Build a consistent look for your packaging, storefront and social posts with a logo, colours and typography."],
  ["digital-marketing", "Plan social media content", "bros-shoes.webp", "Plan a launch calendar, design posts and coordinate publishing across Instagram and Facebook."],
  ["seo-performance", "Improve search visibility", null, "Find pages that search engines miss, fix broken navigation and identify what slows down your site."],
];

function Thumbnail({ slug, image }) {
  return (
    <span aria-hidden="true" className="relative h-9 w-14 shrink-0 overflow-hidden rounded-md border border-line bg-panel">
      {image ? (
        <Image src={`/samples/${image}`} alt="" fill sizes="56px" className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-110" />
      ) : (
        <svg viewBox="0 0 56 36" className="w-full text-accent" fill="none" stroke="currentColor" strokeWidth="2">
          {slug === "seo-performance" ? <path d="M5 28L16 16L25 22L39 9L44 14L51 6M43 6H51V14" /> :
            <path d="M8 8H48M8 16H34M8 24H42M8 30H22" strokeWidth="4" />}
        </svg>
      )}
    </span>
  );
}

function Illustration({ slug, image, expanded = false }) {
  if (image) return <Image src={`/samples/${image}`} alt="" fill sizes={expanded ? "95vw" : "(min-width: 900px) 560px, 92vw"} className={expanded ? "object-contain" : "object-cover object-top"} />;
  const stock = slug === "product-management-software";
  const rows = stock ? ["Oak chair · Natural", "Desk lamp · Black", "Linen sofa · Sand"] : ["Page speed", "Internal links", "Search indexing"];
  return (
    <div aria-hidden="true" className="grid h-full content-center gap-4 bg-panel px-7 text-sm">
      <div className="font-mono text-xs uppercase tracking-widest text-accent">{stock ? "Stock overview" : "Website audit"} / Example</div>
      {rows.map((label, i) => (
        <div key={label} className="flex items-center justify-between border-b border-line pb-2">
          {label}<span className="text-accent">{stock ? ["18 units", "4 units", "12 units"][i] : ["Review images", "Check redirects", "Check sitemap"][i]}</span>
        </div>
      ))}
    </div>
  );
}

export function Services() {
  const [selected, select] = useState(goals[0][0]);
  const dialog = useRef(null);
  const current = goals.find(([slug]) => slug === selected);
  return (
    <section id="services" className="scroll-mt-20 border-y border-line py-14 lg:py-20">
      <Container>
        <p className="mb-3 font-mono text-xs uppercase tracking-[.18em] text-accent">01 / Services</p>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">What do you want to <em className="font-serif font-normal text-accent">achieve?</em></h2>
          <Link href="/services/" className="text-sm text-ink-dim hover:text-accent">View all services ↗</Link>
        </div>
        <div className="grid items-start lg:grid-cols-[.85fr_1.15fr] lg:gap-x-12">
          {goals.map(([slug, goal, image, summary]) => {
            const service = servicePages.find(item => item.slug === slug);
            const active = selected === slug;
            return (
              <div key={slug} className="contents">
                <button type="button" onClick={() => select(slug)} aria-expanded={active} aria-controls={`detail-${slug}`}
                  className="group flex min-h-16 cursor-pointer items-center gap-3 border-b border-line px-2 text-left text-sm font-medium text-ink-dim transition-colors hover:text-ink aria-expanded:rounded-lg aria-expanded:border-transparent aria-expanded:bg-accent/10 aria-expanded:text-accent sm:text-base lg:col-start-1">
                  <Thumbnail slug={slug} image={image} />
                  {goal}
                  <span aria-hidden="true" className="ml-auto motion-safe:transition-transform motion-safe:group-hover:translate-x-1">{active ? "→" : "+"}</span>
                </button>
                <article id={`detail-${slug}`} hidden={!active} className="my-3 self-stretch overflow-hidden rounded-2xl border border-line bg-surface motion-safe:animate-[modelEntry_350ms_ease-out] lg:col-start-2 lg:row-start-1 lg:row-end-10 lg:my-0">
                  {active && (slug === "3d-configurators" ? <PergolaViews /> : (
                    <button type="button" onClick={() => dialog.current.showModal()} aria-label={`Enlarge ${service.name} example`} className="group relative block h-52 w-full cursor-zoom-in overflow-hidden sm:h-72">
                      <Illustration slug={slug} image={image} />
                      <span className="absolute bottom-3 right-3 rounded-full bg-black/85 px-4 py-2 text-xs font-medium text-white transition-colors group-hover:text-accent">View example ↗</span>
                    </button>
                  ))}
                  <div className="p-5 sm:p-7">
                    <h3 className="text-2xl font-semibold leading-tight tracking-tight text-ink">{service.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-dim sm:text-base">{summary}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-5 text-sm">
                      <Link className="rounded-full bg-accent px-5 py-3 font-semibold text-canvas" href={`/services/${slug}/`}>Explore service ↗</Link>
                      <Link className="text-ink hover:text-accent" href={`/?service=${encodeURIComponent(service.name)}#contact`}>Discuss a project →</Link>
                      {slug === "3d-configurators" && <a className="text-accent" href="https://pergola.gridandlogic.com/" target="_blank" rel="noopener noreferrer">Try live ↗</a>}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
        <dialog ref={dialog} aria-label="Service example" className="fixed inset-0 m-auto w-[94vw] max-w-5xl rounded-2xl border border-line bg-surface text-ink backdrop:bg-black/85">
          <div className="flex items-center justify-between gap-4 px-5 py-3">
            <h3 className="font-semibold">{servicePages.find(item => item.slug === selected).name} · Example</h3>
            <button type="button" onClick={() => dialog.current.close()} className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm hover:border-accent">Close ×</button>
          </div>
          <div className="relative h-[min(72svh,64vw)] min-h-56">
            <Illustration slug={selected} image={current[2]} expanded />
          </div>
        </dialog>
      </Container>
    </section>
  );
}
