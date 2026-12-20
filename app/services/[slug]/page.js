import { serviceDetails } from "@/app/data/service-details";
import { CustomConfiguratorPage } from "@/app/components/CustomConfiguratorPage";
import { customDescription, customTitle } from "@/app/data/configurator-offers";
import { notFound } from "next/navigation";
import Link from "next/link";
import { servicePages } from "@/app/data/agency";
import { StructuredData } from "@/app/components/StructuredData";
import { serviceAnswers, projects } from "@/app/data/search-content";
export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = servicePages.find((s) => s.slug === slug);
  if (!s) return {};
  if (slug === "3d-configurators") {
    const path = "/services/3d-configurators/";
    return {
      title: customTitle,
      description: customDescription,
      alternates: { canonical: path },
      openGraph: { title: customTitle + " | Grid & Logic", description: customDescription, url: path },
    };
  }
  return {
    title:
      slug === "web-development"
        ? "Website Development Agency in Karachi, Pakistan"
        : slug === "ecommerce"
          ? "Ecommerce Website Development in Pakistan"
          : slug === "catalogue-design"
            ? "Product Catalogue Design in Pakistan"
            : slug === "digital-marketing"
              ? "Social Media Management in Pakistan"
              : slug === "branding"
                ? "Brand Identity & Design in Pakistan"
                : slug === "seo-performance"
                  ? "Technical SEO & Website Performance in Pakistan"
                  : `${s.name} in Pakistan`,
    description: `${s.description} Grid & Logic is a remote digital agency operating from Karachi, Pakistan, and working with clients worldwide.`,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: {
      title: s.name + " | Grid & Logic",
      description: s.description,
      url: `/services/${s.slug}/`,
    },
  };
}
export default async function Service({ params }) {
  const { slug } = await params;
  const s = servicePages.find((s) => s.slug === slug);
  if (!s) notFound();
  if (slug === "3d-configurators") return <CustomConfiguratorPage service={s} />;
  return (
    <main id="main">
      <StructuredData service={s} answers={serviceAnswers[slug]} />
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link> / <Link href="/services/">Services</Link> / {s.name}
          </div>
          <div className="eyebrow" style={{ marginTop: 35 }}>
            <span className="dot" />
            {s.name}
          </div>
          <h1>{s.name}</h1>
          <p>{s.description}</p>
          <a
            className="btn primary"
            href={`/?service=${encodeURIComponent(s.name)}#contact`}
          >
            Tell us about your project{" "}
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </section>
      <section className="section wrap content-grid">
        <div>
          <div className="eyebrow">The approach</div>
          <h2>{s.name}, built around your business.</h2>
          <p>{s.paragraph}</p>
          <p>
            We begin with a conversation about your goals and agree a clear
            scope before work starts. Every engagement is tailored to the
            business and its audience.
          </p>
        </div>
        <div>
          <div className="eyebrow">What we can help with</div>
          <h2>A clear scope. A useful result.</h2>
          <ul>
            {s.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Exact deliverables, integrations, timelines, and ongoing support are
            agreed in your project proposal.
          </p>
        </div>
      </section>
      <section className="section wrap service-detail-grid">
        {serviceDetails[slug]?.map(([heading, copy]) => (<article className="reveal" key={heading}><h2>{heading}</h2><p>{copy}</p></article>))}
      </section>
      <section className="section faq">
        <div className="wrap faq-layout">
          <div>
            <div className="eyebrow">Before you start</div>
            <h2>Your questions, answered.</h2>
            <p>Practical details to help you plan the right project.</p>
          </div>
          <div>
            {serviceAnswers[slug].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {projects.some((p) => p.services.includes(slug)) && (
        <section className="section wrap">
          <h2>Related project work</h2>
          <div className="service-links">
            {projects
              .filter((p) => p.services.includes(slug))
              .map((p) => (
                <a
                  className="service-link"
                  key={p.slug}
                  href={`/work/${p.slug}/`}
                >
                  <h3>{p.name} ↗</h3>
                  <p>{p.description}</p>
                </a>
              ))}
          </div>
        </section>
      )}
      <section className="section faq">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Continue exploring</div>
              <h2>The right skills, together.</h2>
            </div>
          </div>
          <div className="service-links">
            {servicePages
              .filter((x) => x.slug !== slug)
              .map((x) => (
                <a
                  className="service-link"
                  href={`/services/${x.slug}/`}
                  key={x.slug}
                >
                  <h3>{x.name} ↗</h3>
                  <p>{x.description}</p>
                </a>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
