export const siteUrl = "https://trofbur.vercel.app";

export function pageAlternates(lang: string, path: string) {
  return {
    canonical: `${siteUrl}/${lang}/${path}`,
    languages: {
      bn: `${siteUrl}/bn/${path}`,
      en: `${siteUrl}/en/${path}`,
      "x-default": `${siteUrl}/en/${path}`,
    },
  };
}
