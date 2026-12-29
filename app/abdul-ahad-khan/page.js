import Link from "next/link";
import { StructuredData } from "@/app/components/StructuredData";
import { ceo } from "@/app/data/team";
import { siteUrl } from "@/app/lib/site-url";

const path = "/abdul-ahad-khan/";

export const metadata = {
  title: "Abdul Ahad Khan | CEO",
  description:
    "Abdul Ahad Khan is the CEO of Grid & Logic (Grid and Logic). Learn about his role leading the studio’s custom website, ecommerce, 3D, brand, and social media work.",
  alternates: { canonical: path },
  openGraph: {
    type: "profile",
    title: "Abdul Ahad Khan | CEO of Grid & Logic",
    description: ceo.bio,
    url: path,
  },
};

export default function AbdulAhadKhanProfile() {
  return (
    <main id="main">
      <StructuredData
        page={{
          path,
          name: "Abdul Ahad Khan, CEO of Grid & Logic",
          description: ceo.bio,
          type: "ProfilePage",
          mainEntity: { "@id": `${siteUrl}${path}#person` },
          parent: { path: "/about/", name: "About Grid & Logic" },
        }}
      />
      <section className="page-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/about/">About</Link> / {ceo.name}
          </nav>
          <div className="eyebrow" style={{ marginTop: 35 }}>Leadership</div>
          <h1>{ceo.name}</h1>
          <p><strong>{ceo.role}.</strong> He leads the team behind Grid &amp; Logic’s custom websites and digital experiences.</p>
        </div>
      </section>
      <section className="section wrap content-grid" aria-labelledby="ceo-profile-heading">
        <div>
          <h2 id="ceo-profile-heading">Who is the CEO of Grid &amp; Logic?</h2>
          <p>{ceo.bio}</p>
          <p>
            Grid &amp; Logic, also written Grid and Logic, is a digital agency that designs and codes websites, online stores, and interactive 3D experiences for businesses.
          </p>
        </div>
        <div>
          <h2>Explore his work and the studio</h2>
          <p>See the services and selected projects shaped by the Grid &amp; Logic team.</p>
          <nav className="profile-links" aria-label="Explore Grid and Logic">
            <Link href="/services/web-development/">Custom website development ↗</Link>
            <Link href="/services/3d-configurators/">3D product experiences ↗</Link>
            <Link href="/#configurator-preview">Interactive 3D demos ↗</Link>
          </nav>
          <h3 className="mt-8">Public profiles</h3>
          <nav className="profile-links" aria-label="Abdul Ahad Khan public profiles">
            {ceo.profiles.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
