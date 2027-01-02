import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Aup from "@/features/legal/aup";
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
    alternates: await pageAlternates(lang, "legal/aup"),
    title: `${messages.home.acceptableUsePolicy} — Trofbur`,
  };
}

export default async function AupPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Aup messages={messages} lang={lang} />;
}
