import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Apps from "@/features/apps/apps";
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
  return {
    ...messages.metadata,
    alternates: await pageAlternates(lang, "apps"),
    title: `${messages.home.ourAppsTitle} — Trofbur`,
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
