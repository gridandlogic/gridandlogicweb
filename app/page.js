import { Hero } from "@/app/sections/Hero";
import { CapabilityStrip } from "@/app/sections/CapabilityStrip";
import { Services } from "@/app/sections/Services";
import { Samples } from "@/app/sections/Samples";
import { FeaturedShowcase } from "@/app/sections/FeaturedShowcase";
import { SiteIntro } from "@/app/components/SiteIntro";
import { ClientWork } from "@/app/sections/ClientWork";
import { Process } from "@/app/sections/Process";
import { Studio } from "@/app/sections/Studio";
import { CeoFeature } from "@/app/sections/CeoFeature";
import { Testimonial } from "@/app/sections/Testimonial";
import { Journal } from "@/app/sections/Journal";
import { Contact } from "@/app/sections/Contact";
import { StructuredData } from "@/app/components/StructuredData";

export default function HomePage() {
  return (
    <main id="main">
      <SiteIntro />
      <StructuredData />
      <Hero />
      <CapabilityStrip />
      <Services />
      <FeaturedShowcase />
      <Samples />
      <ClientWork />
      <Process />
      <Studio />
      <CeoFeature />
      <Testimonial />
      <Journal />
      <Contact />
    </main>
  );
}
