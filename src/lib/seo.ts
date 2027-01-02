import { headers } from "next/headers";

export async function pageAlternates(lang: string, path: string) {
  const headersList = await headers();
  const host = headersList.get("host") || "trofbur.pntr.dev";
  const protocol = headersList.get("x-forwarded-proto") || "https";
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
