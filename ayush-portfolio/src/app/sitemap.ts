import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: "2026-12-22" }];
}
