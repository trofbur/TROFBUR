import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Tools from "@/features/products/tools";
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
    alternates: pageAlternates(lang, "tools"),
    title: `${isBn ? "টুলস" : "Tools"} — Trofbur`,
    description: isBn ? "জটিল কাজ সহজ করার জন্য দরকারী ইউটিলিটি এবং ডিজিটাল টুলস।" : "Essential utility tools and automated digital solutions.",
  };
}

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Tools messages={messages} lang={lang} />;
}
