import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

const pages = [
  { path: "", changeFrequency: "daily", priority: 1 },
  { path: "/technicians", changeFrequency: "daily", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency,
    priority,
  }));
}
