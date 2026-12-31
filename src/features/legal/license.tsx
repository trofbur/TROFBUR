"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface LicenseProps {
  messages: LocaleMessages;
  lang: string;
}

export default function License({ messages, lang }: LicenseProps) {
  const license = messages.licensePage;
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
            {license.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {license.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec1Title}</h2>
            <p className="text-sm sm:text-base">{license.sec1P1}</p>
            <p className="text-sm sm:text-base">{license.sec1P2}</p>
            <p className="text-sm sm:text-base">{license.sec1P3}</p>
            <p className="text-sm sm:text-base">{license.sec1P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec2Title}</h2>
            <p className="text-sm sm:text-base">{license.sec2P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec2Bullet1}</li>
              <li>{license.sec2Bullet2}</li>
              <li>{license.sec2Bullet3}</li>
              <li>{license.sec2Bullet4}</li>
              <li>{license.sec2Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec2P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec3Title}</h2>
            <p className="text-sm sm:text-base">{license.sec3P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec3Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec3Bullet1}</li>
              <li>{license.sec3Bullet2}</li>
              <li>{license.sec3Bullet3}</li>
              <li>{license.sec3Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec3P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec4Title}</h2>
            <p className="text-sm sm:text-base">{license.sec4P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec4Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec4Bullet1}</li>
              <li>{license.sec4Bullet2}</li>
              <li>{license.sec4Bullet3}</li>
              <li>{license.sec4Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec4P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec5Title}</h2>
            <p className="text-sm sm:text-base">{license.sec5P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec5Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec5Bullet1}</li>
              <li>{license.sec5Bullet2}</li>
              <li>{license.sec5Bullet3}</li>
              <li>{license.sec5Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec5P2}</p>
            <p className="text-sm sm:text-base">{license.sec5P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec6Title}</h2>
            <p className="text-sm sm:text-base">{license.sec6P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec6Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec6Bullet1}</li>
              <li>{license.sec6Bullet2}</li>
              <li>{license.sec6Bullet3}</li>
              <li>{license.sec6Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec6P2}</p>
            <p className="text-sm sm:text-base">{license.sec6P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec7Title}</h2>
            <p className="text-sm sm:text-base">{license.sec7P1}</p>
            <p className="text-sm sm:text-base">{license.sec7P2}</p>
            <p className="text-sm sm:text-base">{license.sec7P3}</p>
            <p className="text-sm sm:text-base">{license.sec7P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec8Title}</h2>
            <p className="text-sm sm:text-base">{license.sec8P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec8Bullet1}</li>
              <li>{license.sec8Bullet2}</li>
              <li>{license.sec8Bullet3}</li>
              <li>{license.sec8Bullet4}</li>
              <li>{license.sec8Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec8P2}</p>
            <p className="text-sm sm:text-base">{license.sec8P3}</p>
            <p className="text-sm sm:text-base">{license.sec8P4}</p>
            <p className="text-sm sm:text-base">{license.sec8P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec9Title}</h2>
            <p className="text-sm sm:text-base">{license.sec9P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec9Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec9Bullet1}</li>
              <li>{license.sec9Bullet2}</li>
              <li>{license.sec9Bullet3}</li>
              <li>{license.sec9Bullet4}</li>
              <li>{license.sec9Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec9P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec10Title}</h2>
            <p className="text-sm sm:text-base">{license.sec10P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec10Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec10Bullet1}</li>
              <li>{license.sec10Bullet2}</li>
              <li>{license.sec10Bullet3}</li>
              <li>{license.sec10Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec10P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec11Title}</h2>
            <p className="text-sm sm:text-base">{license.sec11P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec11Bullet1}</li>
              <li>{license.sec11Bullet2}</li>
              <li>{license.sec11Bullet3}</li>
              <li>{license.sec11Bullet4}</li>
              <li>{license.sec11Bullet5}</li>
              <li>{license.sec11Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec11P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec12Title}</h2>
            <p className="text-sm sm:text-base">{license.sec12P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{license.licSec12Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec12Bullet1}</li>
              <li>{license.sec12Bullet2}</li>
              <li>{license.sec12Bullet3}</li>
              <li>{license.sec12Bullet4}</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec13Title}</h2>
            <p className="text-sm sm:text-base">{license.sec13P1}</p>
            <p className="text-sm sm:text-base">{license.sec13P2}</p>
            <p className="text-sm sm:text-base">{license.sec13P3}</p>
            <p className="text-sm sm:text-base">{license.sec13P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec14Title}</h2>
            <p className="text-sm sm:text-base">{license.sec14P1}</p>
            <p className="text-sm sm:text-base">{license.sec14P2}</p>
            <p className="text-sm sm:text-base">{license.sec14P3}</p>
            <p className="text-sm sm:text-base">{license.sec14P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec15Title}</h2>
            <p className="text-sm sm:text-base">{license.sec15P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec15Bullet1}</li>
              <li>{license.sec15Bullet2}</li>
              <li>{license.sec15Bullet3}</li>
              <li>{license.sec15Bullet4}</li>
              <li>{license.sec15Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec15P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec16Title}</h2>
            <p className="text-sm sm:text-base">{license.sec16P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{license.sec16Bullet1}</li>
              <li>{license.sec16Bullet2}</li>
              <li>{license.sec16Bullet3}</li>
              <li>{license.sec16Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{license.sec16P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec17Title}</h2>
            <p className="text-sm sm:text-base">{license.sec17P1}</p>
            <p className="text-sm sm:text-base">{license.sec17P2}</p>
            <p className="text-sm sm:text-base">{license.sec17P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{license.sec18Title}</h2>
            <p className="text-sm sm:text-base">{license.sec18P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{license.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {license.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {supportEmail && (
              <p className="text-sm sm:text-base">
                {license.supportEmailLabel} <a href={getEmailHref(supportEmail)} target={supportEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={supportEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{supportEmail}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{license.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
