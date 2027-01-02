import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Apps from "@/features/products/apps";
import {
  getLocaleMessages,
  isLocale,
  locales,
  Locale,
} from "@/locales/locales";

export const instant = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const messages = getLocaleMessages(lang as Locale);
  const isBn = lang === "bn";
  return {
    ...messages.metadata,
    alternates: pageAlternates(lang, "apps"),
    title: `${isBn ? "অ্যাপস" : "Apps"} — Trofbur`,
    description: messages.home.ourAppsSub,
  };
}

export default async function AppsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Apps messages={messages} lang={lang} />;
}
