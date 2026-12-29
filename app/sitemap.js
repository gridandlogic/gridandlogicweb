import { siteUrl } from "@/app/lib/site-url";
import { servicePages } from "@/app/data/agency";
export default function sitemap() {
  return [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.8 },
    { path: "/about/", priority: 0.8 },
    { path: "/karachi/", priority: 0.8 },
    { path: "/abdul-ahad-khan/", priority: 0.8 },
    { path: "/configurators/", priority: 0.8 },
    ...servicePages.map((service) => ({
      path: `/services/${service.slug}/`,
      priority: 0.8,
    })),
    { path: "/privacy/", priority: 0.2 },
  ].map(({ path, priority }) => ({
    url: siteUrl + path,
    changeFrequency: "monthly",
    priority,
  }));
}
