import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers();
  const host = headersList.get("host") || "trofbur.pntr.dev";
  const protocol = headersList.get("x-forwarded-proto") || "https";
  const currentDomain = `${protocol}://${host}`;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${currentDomain}/sitemap.xml`,
  };
}
