import type { MetadataRoute } from "next";
import { absoluteUrl, PUBLIC_PAGES } from "../lib/public-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updated,
  }));
}
