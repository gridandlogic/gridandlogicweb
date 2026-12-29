import Showcase from "./sections/Showcase";
import { Hero } from "@/app/sections/Hero";
import { CapabilityStrip } from "@/app/sections/CapabilityStrip";
import { Services } from "@/app/sections/Services";
import { Samples } from "@/app/sections/Samples";
import { SiteIntro } from "@/app/components/SiteIntro";
import { Studio } from "@/app/sections/Studio";
import { CeoFeature } from "@/app/sections/CeoFeature";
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
      <Showcase />
      <Samples />
      <Studio />
      <CeoFeature />
      <Contact />
    </main>
  );
}
