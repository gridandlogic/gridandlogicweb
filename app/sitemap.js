import { siteUrl } from "@/app/lib/site-url";
import { servicePages } from "@/app/data/agency";
import { projects } from "@/app/data/search-content";
export default function sitemap() {
  return [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.8 },
    { path: "/about/", priority: 0.8 },
    { path: "/karachi/", priority: 0.8 },
    { path: "/abdul-ahad-khan/", priority: 0.8 },
    { path: "/work/", priority: 0.8 },
    { path: "/configurators/", priority: 0.8 },
    ...projects.map((project) => ({
      path: `/work/${project.slug}/`,
      priority: 0.8,
      images: [`${siteUrl}/assets/${project.image}`],
    })),
    ...servicePages.map((service) => ({
      path: `/services/${service.slug}/`,
      priority: 0.8,
    })),
    { path: "/privacy/", priority: 0.2 },
  ].map(({ path, priority, images }) => ({
    url: siteUrl + path,
    changeFrequency: "monthly",
    priority,
    ...(images ? { images } : {}),
  }));
}
