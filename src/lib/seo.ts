import { headers } from "next/headers";

export async function pageAlternates(lang: string, path: string) {
  let host = "trofbur.pntr.dev";
  let protocol = "https";
  try {
    const headersList = await headers();
    host = headersList.get("host") || "trofbur.pntr.dev";
    protocol = headersList.get("x-forwarded-proto") || "https";
  } catch {
    // Fallback during build / static prerendering
  }
  const siteUrl = `${protocol}://${host}`;

  return {
    canonical: `${siteUrl}/${lang}/${path}`,
    languages: {
      bn: `${siteUrl}/bn/${path}`,
      en: `${siteUrl}/en/${path}`,
      "x-default": `${siteUrl}/en/${path}`,
    },
  };
}
