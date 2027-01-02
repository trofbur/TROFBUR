import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Products from "@/features/products/products";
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
    alternates: pageAlternates(lang, "products"),
    title: `${isBn ? "প্রডাক্টসমূহ" : "Products"} — Trofbur`,
    description: messages.home.ourAppsSub,
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Products messages={messages} lang={lang} />;
}
