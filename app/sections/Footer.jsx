import Link from "next/link";
import { Container } from "@/app/components/ui/Container";
import { Logo } from "@/app/components/ui/Logo";
import { Reveal } from "@/app/components/ui/Reveal";
import { servicePages } from "@/app/data/agency";
import { site, socials } from "@/app/data/site";

const pages = [
  { label: "Home", href: "/" },
  { label: "About the studio", href: "/about/" },
  { label: "Karachi web development", href: "/karachi/" },
  { label: "Abdul Ahad Khan, CEO", href: "/abdul-ahad-khan/" },
  { label: "Interactive 3D demos", href: "/#configurator-preview" },
  { label: "3D configurator packages", href: "/configurators/" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas" aria-label="Site footer">
      <Container className="py-12 lg:py-20">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:py-20">
          <Reveal delay={0.04}>
            <Link href="/" aria-label={`${site.name} home`} className="inline-flex"><Logo /></Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-ink-dim">A remote digital agency operating from Karachi, Pakistan. We design and code websites, online stores, and 3D experiences for brands worldwide.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full border border-line px-3 text-xs text-ink-dim transition-[border-color,color,transform] duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent focus-visible:border-accent">{social.label} ↗</a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Explore</h2>
            <ul className="mt-5 space-y-3">
              {pages.map((page) => (
                <li key={page.href}><Link href={page.href} className="inline-flex min-h-8 items-center text-sm text-ink-dim transition-[color,transform] duration-300 hover:translate-x-1 hover:text-ink">{page.label}</Link></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.16}>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Expertise</h2>
            <ul className="mt-5 space-y-3">
              {servicePages.map((service) => (
                <li key={service.slug}><Link href={`/services/${service.slug}/`} className="inline-flex min-h-8 items-center text-sm text-ink-dim transition-[color,transform] duration-300 hover:translate-x-1 hover:text-ink">{service.name}</Link></li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.22}>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Connect</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={site.emailHref} className="inline-flex min-h-8 items-center break-all text-ink-dim transition-colors hover:text-ink">{site.email}</a></li>
              <li><a href={site.phoneHref} className="inline-flex min-h-8 items-center text-ink-dim transition-colors hover:text-ink">{site.phone}</a></li>
              <li><a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center text-ink-dim transition-colors hover:text-ink">WhatsApp ↗</a></li>
            </ul>
          </Reveal>
        </div>
        <div className="relative overflow-hidden border-t border-line pt-10" aria-hidden="true"><p className="select-none whitespace-nowrap text-center text-[clamp(2.6rem,8vw,9rem)] font-black leading-[0.9] tracking-[-0.075em] text-accent/[0.14]">GRID <span className="text-accent/[0.28]">&amp;</span> LOGIC</p><div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" /></div>
        <div className="flex flex-col gap-3 border-t border-line pt-7 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Grid &amp; Logic</p>
          <div className="flex items-center gap-6"><span>Design meets logic.</span><Link href="/privacy/" className="hover:text-ink">Privacy</Link><a href="#main" className="text-accent hover:text-ink">Back to top ↑</a></div>
        </div>
      </Container>
    </footer>
  );
}
