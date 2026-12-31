import { locales, isLocale } from "@/locales/locales";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <html lang={lang} className="h-full antialiased bg-white text-black">
      <body className="min-h-full bg-white text-black flex flex-col">
        {children}
      </body>
    </html>
  );
}
