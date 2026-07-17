import type { MetadataRoute } from "next";
import { services, projects, posts, cities } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aurainteriors.in";
  const staticPages = ["", "/about", "/services", "/portfolio", "/design-ideas", "/cost-calculator", "/style-quiz", "/consultation", "/contact", "/blog", "/testimonials", "/faqs", "/careers", "/privacy", "/terms"];
  return [
    ...staticPages.map(p => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...services.map(s => ({ url: `${base}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...projects.map(p => ({ url: `${base}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...posts.map(p => ({ url: `${base}/blog/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...cities.map(c => ({ url: `${base}/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.9 }))
  ];
}
