import Link from "next/link";
import { Container } from "@/app/components/ui/Container";
import { Eyebrow } from "@/app/components/ui/Eyebrow";
import { Reveal } from "@/app/components/ui/Reveal";
import { ceo } from "@/app/data/team";

export function CeoFeature() {
  return (
    <section id="ceo" aria-labelledby="ceo-feature-title" className="scroll-mt-24 border-t border-line py-20 lg:py-28">
      <Container>
        <Reveal>
          <Eyebrow index="05">Leadership</Eyebrow>
          <div className="mt-6 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <h2 id="ceo-feature-title" className="text-h2 text-gradient-ink">Meet Abdul Ahad Khan</h2>
              <p className="mt-3 text-sm font-medium text-accent">CEO of Grid &amp; Logic</p>
            </div>
            <div>
              <p className="max-w-2xl text-lead text-ink-dim">
                {ceo.name} leads the studio’s website development, ecommerce, 3D experiences, brand design, and social media work. Learn about his role and how the team builds for clients.
              </p>
              <Link href="/abdul-ahad-khan/" className="mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent">
                Read the CEO profile <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
