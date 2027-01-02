import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  let host = "trofbur.pntr.dev";
  let protocol = "https";
  try {
    const headersList = await headers();
    host = headersList.get("host") || "trofbur.pntr.dev";
    protocol = headersList.get("x-forwarded-proto") || "https";
  } catch {
    // Fallback during build / static prerendering
  }
  const currentDomain = `${protocol}://${host}`;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${currentDomain}/sitemap.xml`,
  };
}
