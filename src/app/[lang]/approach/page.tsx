import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Approach from "@/features/approach/approach";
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
    alternates: await pageAlternates(lang, "approach"),
    title: `${messages.approachPage.heading} — Trofbur`,
    description: messages.approachPage.subheading,
  };
}

export default async function ApproachPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Approach messages={messages} lang={lang} />;
}
