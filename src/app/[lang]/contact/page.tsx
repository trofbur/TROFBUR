import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Contact from "@/features/contact/contact";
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
    alternates: await pageAlternates(lang, "contact"),
    title: `${messages.directContactPage.heading} — Trofbur`,
    description: messages.directContactPage.subheading,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Contact messages={messages} lang={lang} />;
}
