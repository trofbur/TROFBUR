import type { MetadataRoute } from "next";
import { locales } from "@/locales/locales";

const baseUrl = "https://trofbur.vercel.app";

const paths = [
  "home",
  "apps",
  "projects",
  "approach",
  "technology",
  "about",
  "contact",
  "legal/terms",
  "legal/privacy",
  "legal/refund",
  "legal/delivery",
  "legal/support",
  "legal/license",
  "legal/aup",
  "legal/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const path of paths) {
    for (const locale of locales) {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}/${path}`,
        lastModified: new Date(),
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}/${path}`])
          ),
        },
      });
    }
  }

  return sitemapEntries;
}
