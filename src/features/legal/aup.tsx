"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface AupProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Aup({ messages, lang }: AupProps) {
  const aup = messages.acceptableUsePage;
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
            {aup.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {aup.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec1Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec1P1}</p>
            <p className="text-sm sm:text-base">{aup.sec1P2}</p>
            <p className="text-sm sm:text-base">{aup.sec1P3}</p>
            <p className="text-sm sm:text-base">{aup.sec1P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec2Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec2P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec2Bullet1}</li>
              <li>{aup.sec2Bullet2}</li>
              <li>{aup.sec2Bullet3}</li>
              <li>{aup.sec2Bullet4}</li>
              <li>{aup.sec2Bullet5}</li>
              <li>{aup.sec2Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec2P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec3Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec3P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec3Bullet1}</li>
              <li>{aup.sec3Bullet2}</li>
              <li>{aup.sec3Bullet3}</li>
              <li>{aup.sec3Bullet4}</li>
              <li>{aup.sec3Bullet5}</li>
              <li>{aup.sec3Bullet6}</li>
              <li>{aup.sec3Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec3P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec4Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec4P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec4Bullet1}</li>
              <li>{aup.sec4Bullet2}</li>
              <li>{aup.sec4Bullet3}</li>
              <li>{aup.sec4Bullet4}</li>
              <li>{aup.sec4Bullet5}</li>
              <li>{aup.sec4Bullet6}</li>
              <li>{aup.sec4Bullet7}</li>
              <li>{aup.sec4Bullet8}</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec5Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec5P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec5Bullet1}</li>
              <li>{aup.sec5Bullet2}</li>
              <li>{aup.sec5Bullet3}</li>
              <li>{aup.sec5Bullet4}</li>
              <li>{aup.sec5Bullet5}</li>
              <li>{aup.sec5Bullet6}</li>
              <li>{aup.sec5Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec5P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec6Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec6P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{aup.aupSec6Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec6Bullet1}</li>
              <li>{aup.sec6Bullet2}</li>
              <li>{aup.sec6Bullet3}</li>
              <li>{aup.sec6Bullet4}</li>
              <li>{aup.sec6Bullet5}</li>
              <li>{aup.sec6Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec6P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec7Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec7P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec7Bullet1}</li>
              <li>{aup.sec7Bullet2}</li>
              <li>{aup.sec7Bullet3}</li>
              <li>{aup.sec7Bullet4}</li>
              <li>{aup.sec7Bullet5}</li>
              <li>{aup.sec7Bullet6}</li>
              <li>{aup.sec7Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec7P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec8Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec8P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec8Bullet1}</li>
              <li>{aup.sec8Bullet2}</li>
              <li>{aup.sec8Bullet3}</li>
              <li>{aup.sec8Bullet4}</li>
              <li>{aup.sec8Bullet5}</li>
              <li>{aup.sec8Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec8P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec9Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec9P1}</p>
            <p className="text-sm sm:text-base">{aup.sec9P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec9Bullet1}</li>
              <li>{aup.sec9Bullet2}</li>
              <li>{aup.sec9Bullet3}</li>
              <li>{aup.sec9Bullet4}</li>
              <li>{aup.sec9Bullet5}</li>
              <li>{aup.sec9Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec9P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec10Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec10P1}</p>
            <p className="text-sm sm:text-base">{aup.sec10P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec10Bullet1}</li>
              <li>{aup.sec10Bullet2}</li>
              <li>{aup.sec10Bullet3}</li>
              <li>{aup.sec10Bullet4}</li>
              <li>{aup.sec10Bullet5}</li>
              <li>{aup.sec10Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec10P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec11Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec11P1}</p>
            <p className="text-sm sm:text-base">{aup.sec11P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec11Bullet1}</li>
              <li>{aup.sec11Bullet2}</li>
              <li>{aup.sec11Bullet3}</li>
              <li>{aup.sec11Bullet4}</li>
              <li>{aup.sec11Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec11P3}</p>
            <p className="text-sm sm:text-base">{aup.sec11P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec12Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec12P1}</p>
            <p className="text-sm sm:text-base">{aup.sec12P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec12Bullet1}</li>
              <li>{aup.sec12Bullet2}</li>
              <li>{aup.sec12Bullet3}</li>
              <li>{aup.sec12Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec12P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec13Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec13P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec13Bullet1}</li>
              <li>{aup.sec13Bullet2}</li>
              <li>{aup.sec13Bullet3}</li>
              <li>{aup.sec13Bullet4}</li>
              <li>{aup.sec13Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec13P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec14Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec14P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec14Bullet1}</li>
              <li>{aup.sec14Bullet2}</li>
              <li>{aup.sec14Bullet3}</li>
              <li>{aup.sec14Bullet4}</li>
              <li>{aup.sec14Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec14P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec15Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec15P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{aup.aupSec15Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec15Bullet1}</li>
              <li>{aup.sec15Bullet2}</li>
              <li>{aup.sec15Bullet3}</li>
              <li>{aup.sec15Bullet4}</li>
              <li>{aup.sec15Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec15P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec16Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec16P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{aup.aupSec16Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{aup.sec16Bullet1}</li>
              <li>{aup.sec16Bullet2}</li>
              <li>{aup.sec16Bullet3}</li>
              <li>{aup.sec16Bullet4}</li>
              <li>{aup.sec16Bullet5}</li>
              <li>{aup.sec16Bullet6}</li>
              <li>{aup.sec16Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{aup.sec16P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec17Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec17P1}</p>
            <p className="text-sm sm:text-base">{aup.sec17P2}</p>
            <p className="text-sm sm:text-base">{aup.sec17P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec18Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec18P1}</p>
            <p className="text-sm sm:text-base">{aup.sec18P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec19Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec19P1}</p>
            <p className="text-sm sm:text-base">{aup.sec19P2}</p>
            <p className="text-sm sm:text-base">{aup.sec19P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{aup.sec20Title}</h2>
            <p className="text-sm sm:text-base">{aup.sec20P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{aup.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {aup.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {supportEmail && (
              <p className="text-sm sm:text-base">
                {aup.supportEmailLabel} <a href={getEmailHref(supportEmail)} target={supportEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={supportEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{supportEmail}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{aup.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
