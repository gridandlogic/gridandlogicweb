import Link from "next/link";
import Image from "next/image";
import { StructuredData } from "@/app/components/StructuredData";

export const metadata = {
  title: "Custom Web Development Agency in Karachi, Pakistan",
  description: "Grid & Logic is a remote digital agency operating from Karachi, building custom websites, ecommerce stores, and 3D product configurators for businesses worldwide.",
  alternates: { canonical: "/karachi/" },
  openGraph: {
    title: "Custom Web Development in Karachi | Grid & Logic",
    description: "Custom websites, ecommerce stores, and 3D product configurators from a remote digital agency operating from Karachi, Pakistan.",
    url: "/karachi/",
  },
};

const offerings = [
  { name: "Custom websites", href: "/services/web-development/", description: "Responsive business websites built around clear content, useful navigation, and enquiries." },
  { name: "Ecommerce stores", href: "/services/ecommerce/", description: "Online stores that help customers discover products and move through checkout." },
  { name: "3D configurators", href: "/services/3d-configurators/", description: "Interactive product experiences that let customers explore options in the browser." },
];

export default function KarachiPage() {
  return <main id="main">
    <StructuredData page={{ path: "/karachi/", name: "Web development agency in Karachi", description: metadata.description, type: "WebPage" }} />
    <section className="page-hero"><div className="wrap">
      <div className="breadcrumb"><Link href="/">Home</Link> / Karachi</div>
      <div className="eyebrow" style={{ marginTop: 35 }}>Karachi, Pakistan · Working remotely</div>
      <h1>Web development from Karachi, built for wherever you work.</h1>
      <p>Grid &amp; Logic is a remote digital agency operating from Karachi. We design and code custom websites, ecommerce stores, and 3D product configurators for businesses across Pakistan and around the world.</p>
      <Link className="btn primary" href="/#contact">Tell us about your project ↗</Link>
    </div></section>
    <section className="section wrap" aria-labelledby="karachi-services"><div className="content-grid"><div><div className="eyebrow">What we build</div><h2 id="karachi-services">A focused team for digital products.</h2></div><p>Whether you are launching in Karachi or serving customers internationally, the work starts with your offer, your audience, and what the website needs to help them do.</p></div>
      <div className="service-list" style={{ marginTop: 40 }}>{offerings.map((offering, index) => <Link className="service-row" href={offering.href} key={offering.href}><span className="num">0{index + 1}</span><div><h3>{offering.name}</h3></div><p>{offering.description}</p><span className="circle" aria-hidden="true">↗</span></Link>)}</div>
    </section>
    <section className="section wrap" aria-labelledby="karachi-work"><div className="content-grid"><div><div className="eyebrow">Selected work</div><h2 id="karachi-work">Built for a real business.</h2><p>For Zaka Engineering Containers &amp; Prefab, our work includes its website and catalogue. The site presents container spaces, services, and design collections in one place.</p><Link className="text-link" href="/work/zaka-engineering/">Explore the Zaka Engineering project ↗</Link></div><Link href="/work/zaka-engineering/" className="project"><Image src="/assets/zaka.webp" alt="Zaka Engineering website preview" width={1440} height={1000} sizes="(max-width: 760px) 90vw, 45vw" className="case-image" /></Link></div></section>
    <section className="section wrap" aria-labelledby="karachi-questions"><div className="content-grid"><div><div className="eyebrow">Common questions</div><h2 id="karachi-questions">Working with Grid &amp; Logic</h2></div><div><h3>Do you only work with businesses in Karachi?</h3><p>No. We operate from Karachi and work remotely with businesses across Pakistan and internationally.</p><h3>What should I send for a website estimate?</h3><p>Tell us about your business, the pages or products you need, your target customers, and any existing website. We can then discuss scope, timing, and the next step.</p><Link className="text-link" href="/about/">Learn about the studio ↗</Link></div></div></section>
  </main>;
}
