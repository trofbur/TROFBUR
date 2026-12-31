"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface RefundProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Refund({ messages, lang }: RefundProps) {
  const refund = messages.refundPage;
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
            {refund.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {refund.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">
          <p className="text-sm sm:text-base">{refund.intro1}</p>
          <p className="text-sm sm:text-base">{refund.intro2}</p>
          <p className="text-sm sm:text-base">{refund.intro3}</p>
          <p className="text-sm sm:text-base">{refund.intro4}</p>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec1Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec1P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec1Bullet1}</li>
              <li>{refund.sec1Bullet2}</li>
              <li>{refund.sec1Bullet3}</li>
              <li>{refund.sec1Bullet4}</li>
              <li>{refund.sec1Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec1P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec2Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec2P1}</p>
            <p className="text-sm sm:text-base">{refund.sec2P2}</p>
            <p className="text-sm sm:text-base">{refund.sec2P3}</p>
            <p className="text-sm sm:text-base">{refund.sec2P4}</p>
            <p className="text-sm sm:text-base">{refund.sec2P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec3Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec3P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec3Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec3Bullet1}</li>
              <li>{refund.sec3Bullet2}</li>
              <li>{refund.sec3Bullet3}</li>
              <li>{refund.sec3Bullet4}</li>
              <li>{refund.sec3Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec3P2}</p>
            <p className="text-sm sm:text-base">{refund.sec3P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec4Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec4P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec4Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec4Bullet1}</li>
              <li>{refund.sec4Bullet2}</li>
              <li>{refund.sec4Bullet3}</li>
              <li>{refund.sec4Bullet4}</li>
              <li>{refund.sec4Bullet5}</li>
              <li>{refund.sec4Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec4P2}</p>
            <p className="text-sm sm:text-base">{refund.sec4P3}</p>
            <p className="text-sm sm:text-base">{refund.sec4P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec5Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec5P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec5Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec5Bullet1}</li>
              <li>{refund.sec5Bullet2}</li>
              <li>{refund.sec5Bullet3}</li>
              <li>{refund.sec5Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec5P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec6Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec6P1}</p>
            <p className="text-sm sm:text-base">{refund.sec6P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec6Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec6Bullet1}</li>
              <li>{refund.sec6Bullet2}</li>
              <li>{refund.sec6Bullet3}</li>
              <li>{refund.sec6Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec6P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec7Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec7P1}</p>
            <p className="text-sm sm:text-base">{refund.sec7P2}</p>
            <p className="text-sm sm:text-base">{refund.sec7P3}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec7Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec7Bullet1}</li>
              <li>{refund.sec7Bullet2}</li>
              <li>{refund.sec7Bullet3}</li>
              <li>{refund.sec7Bullet4}</li>
              <li>{refund.sec7Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec7P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec8Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec8P1}</p>
            <p className="text-sm sm:text-base">{refund.sec8P2}</p>
            <p className="text-sm sm:text-base">{refund.sec8P3}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec8Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec8Bullet1}</li>
              <li>{refund.sec8Bullet2}</li>
              <li>{refund.sec8Bullet3}</li>
              <li>{refund.sec8Bullet4}</li>
              <li>{refund.sec8Bullet5}</li>
              <li>{refund.sec8Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec8P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec9Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec9P1}</p>
            <p className="text-sm sm:text-base">{refund.sec9P2}</p>
            <p className="text-sm sm:text-base">{refund.sec9P3}</p>
            <p className="text-sm sm:text-base">{refund.sec9P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec10Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec10P1}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec11Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec11P1}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec12Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec12P1}</p>
            <p className="text-sm sm:text-base">{refund.sec12P2}</p>
            <p className="text-sm sm:text-base">{refund.sec12P3}</p>
            <p className="text-sm sm:text-base">{refund.sec12P4}</p>
            <p className="text-sm sm:text-base">{refund.sec12P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec13Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec13P1}</p>
            <p className="text-sm sm:text-base">{refund.sec13P2}</p>
            <p className="text-sm sm:text-base">{refund.sec13P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec14Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec14P1}</p>
            <p className="text-sm sm:text-base">{refund.sec14P2}</p>
            <p className="text-sm sm:text-base">{refund.sec14P3}</p>
            <p className="text-sm sm:text-base">{refund.sec14P4}</p>
            <p className="text-sm sm:text-base">{refund.sec14P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec15Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec15P1}</p>
            <p className="text-sm sm:text-base">{refund.sec15P2}</p>
            <p className="text-sm sm:text-base">{refund.sec15P3}</p>
            <p className="text-sm sm:text-base">{refund.sec15P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec16Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec16P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{refund.refSec16Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{refund.sec16Bullet1}</li>
              <li>{refund.sec16Bullet2}</li>
              <li>{refund.sec16Bullet3}</li>
              <li>{refund.sec16Bullet4}</li>
              <li>{refund.sec16Bullet5}</li>
              <li>{refund.sec16Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{refund.sec16P2}</p>
            <p className="text-sm sm:text-base">{refund.sec16P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec17Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec17P1}</p>
            <p className="text-sm sm:text-base">{refund.sec17P2}</p>
            <p className="text-sm sm:text-base">{refund.sec17P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{refund.sec18Title}</h2>
            <p className="text-sm sm:text-base">{refund.sec18P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{refund.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {refund.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {supportEmail && (
              <p className="text-sm sm:text-base">
                {refund.supportEmailLabel} <a href={getEmailHref(supportEmail)} target={supportEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={supportEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{supportEmail}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{refund.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
