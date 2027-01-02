import { pageAlternates } from "@/lib/seo";
import { notFound } from "next/navigation";
import Projects from "@/features/products/projects";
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
    alternates: pageAlternates(lang, "projects"),
    title: `${isBn ? "প্রজেক্টস" : "Projects"} — Trofbur`,
    description: messages.home.projectsSectionSub,
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = getLocaleMessages(lang as Locale);
  return <Projects messages={messages} lang={lang} />;
}
