import { Hero } from "@/app/sections/Hero";
import { CapabilityStrip } from "@/app/sections/CapabilityStrip";
import { Services } from "@/app/sections/Services";
import { Samples } from "@/app/sections/Samples";
import { SiteIntro } from "@/app/components/SiteIntro";
import { ClientWork } from "@/app/sections/ClientWork";
import { Process } from "@/app/sections/Process";
import { Studio } from "@/app/sections/Studio";
import { Testimonial } from "@/app/sections/Testimonial";
import { Journal } from "@/app/sections/Journal";
import { Contact } from "@/app/sections/Contact";
import { siteUrl } from "@/app/lib/site-url";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Grid & Logic",
      alternateName: "Grid and Logic",
      url: siteUrl,
      email: "info@gridandlogic.com",
      description: "Website development, catalog design and social media management for brands in Pakistan and internationally.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Grid & Logic",
      alternateName: "Grid and Logic",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <main id="main">
      <SiteIntro />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <CapabilityStrip />
      <Services />
      <Samples />
      <ClientWork />
      <Process />
      <Studio />
      <Testimonial />
      <Journal />
      <Contact />
    </main>
  );
}
