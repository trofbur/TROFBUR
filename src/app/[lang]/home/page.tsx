import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Home from "@/features/home/home";
import {
  getLocaleMessages,
  isLocale,
  locales,
} from "@/locales/locales";

export const instant = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/home">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return {
    ...getLocaleMessages(lang).metadata,
    alternates: await pageAlternates(lang, "home"),
  };
}

export default async function HomePage({
  params,
}: PageProps<"/[lang]/home">) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const messages = getLocaleMessages(lang);

  return <Home messages={messages} lang={lang} />;
}
