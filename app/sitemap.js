import { legalLinks, projectSubLinks, services, siteMeta } from "@/lib/site";

export default function sitemap() {
  const coreRoutes = [
    "/",
    "/about",
    "/services",
    "/portfolio",
    "/contact",
    "/cold-outreaching",
    ...services.map((s) => s.href),
    ...projectSubLinks.map((p) => p.href),
    ...legalLinks.map((l) => l.href),
  ];

  const uniquePages = [...new Set(coreRoutes)];

  return uniquePages.map((href) => ({
    url: `${siteMeta.url}${href}`,
    lastModified: new Date(),
    changeFrequency: href === "/" ? "weekly" : "monthly",
    priority: href === "/" ? 1 : href.startsWith("/services/") ? 0.9 : 0.8,
  }));
}
