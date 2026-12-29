import { CeoBio } from "@/app/components/CeoBio";
import Link from "next/link";
import { StructuredData } from "@/app/components/StructuredData";
import { servicePages, faqs } from "@/app/data/agency";
import { Reveal } from "@/app/components/ui/Reveal";
export const metadata = {
  title: "About Our Digital Agency",
  description:
    "Meet CEO Abdul Ahad Khan and Grid & Logic, a remote digital agency operating from Karachi and building custom websites, ecommerce stores, 3D configurators, and brand experiences.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About Grid & Logic",
    description:
      "An independent digital agency connecting design, development, and digital marketing creative.",
    url: "/about/",
  },
};
export default function About() {
  return (
    <main id="main" className="about-page">
      <StructuredData
        page={{
          path: "/about/",
          name: "About Grid & Logic",
          type: "AboutPage",
        }}
      />
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link> / About
          </div>
          <div className="eyebrow" style={{ marginTop: 35 }}>
            Design meets logic
          </div>
          <h1>Where design meets <em>logic.</em></h1>
          <p>{faqs.find(([question]) => question === "What is Grid & Logic?")[1]}</p>
          <p>Led by <Link href="/abdul-ahad-khan/">Abdul Ahad Khan, CEO of Grid &amp; Logic</Link>.</p>
          <div className="about-capabilities" aria-label="What we do">
            <span><strong>01</strong> Custom coded websites</span>
            <span><strong>02</strong> Interactive 3D</span>
            <span><strong>03</strong> Brand &amp; content</span>
          </div>
        </div>
      </section>
      <Reveal as="section" className="section wrap content-grid about-intro">
        <div>
          <h2>One agency. Connected skills.</h2>
          <p>
            We connect visual identity, custom coded websites, frontend development,
            and digital marketing creative. A project can focus on a single
            service or bring several skills together around a launch.
          </p>
          <p>
            We work remotely with businesses worldwide. Scope, milestones,
            responsibilities, and handover are agreed before the work begins.
          </p>
          <Link className="text-link" href="/#configurator-preview">
            Interactive 3D demos ↗
          </Link>
        </div>
        <div>
          <h2>Talk directly with us.</h2>
          <p>
            Tell us what you want to build. You will speak directly with the
            people shaping the work, from the first discussion through launch.
          </p>
          <p>
            Email:{" "}
            <a href="mailto:info@gridandlogic.com">info@gridandlogic.com</a>
            <br />
            WhatsApp: <a href="https://wa.me/923374992211">+92 337 4992211</a>
          </p>
          <p>
            Send a short brief with your business goals, required services, and
            preferred launch date.
          </p>
          <Link className="btn primary" href="/#contact">
            Start a conversation ↗
          </Link>
        </div>
      </Reveal>
      <CeoBio />
      <Reveal as="section" className="section wrap about-editorial" aria-labelledby="author-bio-title">
        <div className="content-grid">
          <div>
            <div className="eyebrow">Editorial team</div>
            <h2 id="author-bio-title">About the authors</h2>
          </div>
          <div>
            <p>
              <strong>Grid &amp; Logic Team</strong> writes about website design
              and development, ecommerce, and 3D product configurators—the work
              and services presented on this site.
            </p>
            <Link className="text-link" href="/#configurator-preview">
              Interactive 3D demos ↗
            </Link>
          </div>
        </div>
      </Reveal>
      <Reveal as="section" className="section wrap about-services">
        <h2>How we can help</h2>
        <div className="service-links">
          {servicePages.map((s) => (
            <a
              className="service-link"
              key={s.slug}
              href={`/services/${s.slug}/`}
            >
              <h3>{s.name} ↗</h3>
              <p>{s.description}</p>
            </a>
          ))}
        </div>
      </Reveal>
    </main>
  );
}
