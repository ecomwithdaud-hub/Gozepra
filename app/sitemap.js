import { legalLinks, projectSubLinks, services, siteMeta } from "@/lib/site";
import { blogPosts } from "@/lib/blog";

export default function sitemap() {
  const coreRoutes = [
    "/",
    "/about",
    "/services",
    "/products/jharoka",
    "/portfolio",
    "/blog",
    "/memes",
    "/industries/schools",
    "/industries/real-estate",
    "/contact",
    "/cold-outreaching",
    ...services.map((s) => s.href),
    ...projectSubLinks.map((p) => p.href),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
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
