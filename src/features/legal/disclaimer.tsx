"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface DisclaimerProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Disclaimer({ messages, lang }: DisclaimerProps) {
  const disclaimer = messages.disclaimerPage;
  const [supportEmail, setSupportEmail] = useState("");
  const websiteUrl = useWebsiteUrl();

  useEffect(() => {
    const unsubscribe = subscribeToSupportEmail((email) => {
      if (email) setSupportEmail(email);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-8 md:px-12 py-16 sm:py-24">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-950">
            {disclaimer.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {disclaimer.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec1Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec1P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec1P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec1P3}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec1P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec2Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec2P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec2Bullet1}</li>
              <li>{disclaimer.sec2Bullet2}</li>
              <li>{disclaimer.sec2Bullet3}</li>
              <li>{disclaimer.sec2Bullet4}</li>
              <li>{disclaimer.sec2Bullet5}</li>
              <li>{disclaimer.sec2Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{disclaimer.sec2P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec3Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec3P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec3P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec3Bullet1}</li>
              <li>{disclaimer.sec3Bullet2}</li>
              <li>{disclaimer.sec3Bullet3}</li>
              <li>{disclaimer.sec3Bullet4}</li>
              <li>{disclaimer.sec3Bullet5}</li>
              <li>{disclaimer.sec3Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{disclaimer.sec3P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec4Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec4P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{disclaimer.discSec4Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec4Bullet1}</li>
              <li>{disclaimer.sec4Bullet2}</li>
              <li>{disclaimer.sec4Bullet3}</li>
              <li>{disclaimer.sec4Bullet4}</li>
              <li>{disclaimer.sec4Bullet5}</li>
              <li>{disclaimer.sec4Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec4P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec5Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec5P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{disclaimer.discSec5Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec5Bullet1}</li>
              <li>{disclaimer.sec5Bullet2}</li>
              <li>{disclaimer.sec5Bullet3}</li>
              <li>{disclaimer.sec5Bullet4}</li>
              <li>{disclaimer.sec5Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec5P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec6Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec6P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec6P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{disclaimer.discSec6Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec6Bullet1}</li>
              <li>{disclaimer.sec6Bullet2}</li>
              <li>{disclaimer.sec6Bullet3}</li>
              <li>{disclaimer.sec6Bullet4}</li>
              <li>{disclaimer.sec6Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec6P3}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec6P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec7Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec7P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec7P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec7P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec8Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec8P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{disclaimer.discSec8Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec8Bullet1}</li>
              <li>{disclaimer.sec8Bullet2}</li>
              <li>{disclaimer.sec8Bullet3}</li>
              <li>{disclaimer.sec8Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec8P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec8P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec9Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec9P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{disclaimer.discSec9Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec9Bullet1}</li>
              <li>{disclaimer.sec9Bullet2}</li>
              <li>{disclaimer.sec9Bullet3}</li>
              <li>{disclaimer.sec9Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec9P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec10Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec10P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec10P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec10P3}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec10P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec11Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec11P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{disclaimer.discSec11Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec11Bullet1}</li>
              <li>{disclaimer.sec11Bullet2}</li>
              <li>{disclaimer.sec11Bullet3}</li>
              <li>{disclaimer.sec11Bullet4}</li>
              <li>{disclaimer.sec11Bullet5}</li>
              <li>{disclaimer.sec11Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec11P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec12Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec12P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec12P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec12P3}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec12P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec13Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec13P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec13P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec13P3}</p>
            <h3 className="text-base font-bold text-zinc-900 pt-2">{disclaimer.sec13P4}</h3>
            <p className="text-sm sm:text-base">{disclaimer.sec13P5}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec13P6}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec14Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec14P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{disclaimer.sec14Bullet1}</li>
              <li>{disclaimer.sec14Bullet2}</li>
              <li>{disclaimer.sec14Bullet3}</li>
              <li>{disclaimer.sec14Bullet4}</li>
              <li>{disclaimer.sec14Bullet5}</li>
              <li>{disclaimer.sec14Bullet6}</li>
              <li>{disclaimer.sec14Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base pt-2">{disclaimer.sec14P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec15Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec15P1}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec15P2}</p>
            <p className="text-sm sm:text-base">{disclaimer.sec15P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{disclaimer.sec16Title}</h2>
            <p className="text-sm sm:text-base">{disclaimer.sec16P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{disclaimer.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {disclaimer.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {supportEmail && (
              <p className="text-sm sm:text-base">
                {disclaimer.supportEmailLabel} <a href={getEmailHref(supportEmail)} target={supportEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={supportEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{supportEmail}</a>
              </p>
            )}
            <div className="pt-4">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center justify-center rounded-full bg-[#0364ff] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#0057e7] active:scale-95 shadow-md"
              >
                {messages.home.contactUs}
              </Link>
            </div>
          </section>

          <div className="pt-6 border-t border-black/10">
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{disclaimer.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
