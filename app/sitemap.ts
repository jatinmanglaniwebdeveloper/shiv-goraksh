import type { MetadataRoute } from "next";
import { chalisas } from "./data";
import { abs, LAST_UPDATED } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: abs("/about"), lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: abs("/chalisa"), lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    ...chalisas.map((c) => ({
      url: abs(`/chalisa/${c.slug}`),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
