import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getAllArticles } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tuton", "/karil", "/metode-penelitian", "/testimoni", "/contoh-hasil", "/artikel"];
  const articles = getAllArticles({ activeOnly: true }).map(({ meta }) => ({ url: `${siteConfig.url}/artikel/${meta.slug}`, lastModified: new Date(meta.publishedAt) }));
  return [...pages.map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date(), changeFrequency: path === "/artikel" ? "daily" as const : "weekly" as const, priority: path === "" ? 1 : .8 })), ...articles];
}
