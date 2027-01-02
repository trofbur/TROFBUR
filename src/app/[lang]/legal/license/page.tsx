import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import License from "@/features/legal/license";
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
    alternates: await pageAlternates(lang, "legal/license"),
    title: `${messages.home.licensePolicy} — Trofbur`,
  };
}

export default async function LicensePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <License messages={messages} lang={lang} />;
}
