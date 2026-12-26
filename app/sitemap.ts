import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";

// Every page search engines should list. Change a page's date when its content changes: Google uses
// it to decide when to look again, and ignores it if it's wrong. /portal stays out on purpose.
const pages = [
  { path: "/", updated: "2026-12-25", image: "/opengraph-image.jpg" },
  { path: "/parents/", updated: "2026-12-25", image: "/media/bridge-gold.webp" },
  { path: "/about/", updated: "2026-12-25", image: "/opengraph-image.jpg" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, updated, image }) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: updated,
    images: [new URL(image, siteUrl).toString()],
  }));
}
