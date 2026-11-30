import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { stories } from "@/content/stories";
import { articles } from "@/content/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/weddings", "/services", "/experience", "/about", "/journal", "/enquire"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...stories.map((s) => ({ url: `${site.url}/weddings/${s.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: `${site.url}/journal/${a.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
