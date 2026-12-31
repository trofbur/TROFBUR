"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface TermsProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Terms({ messages, lang }: TermsProps) {
  const terms = messages.termsPage;
  const [emailAddress, setEmailAddress] = useState("");
  const websiteUrl = useWebsiteUrl();

  useEffect(() => {
    const unsubscribe = subscribeToSupportEmail((email) => {
      if (email) setEmailAddress(email);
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
            {terms.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {terms.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">
          <p className="text-sm sm:text-base">{terms.intro1}</p>
          <p className="text-sm sm:text-base">{terms.intro2}</p>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec1Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec1P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{terms.sec1Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{terms.sec1Bullet1}</li>
              <li>{terms.sec1Bullet2}</li>
            </ul>
            <p className="text-sm sm:text-base">{terms.sec1P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec2Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec2P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{terms.sec2Bullet1}</li>
              <li>{terms.sec2Bullet2}</li>
              <li>{terms.sec2Bullet3}</li>
              <li>{terms.sec2Bullet4}</li>
              <li>{terms.sec2Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{terms.sec2P2}</p>
            <p className="text-sm sm:text-base">{terms.sec2P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec3Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec3P1}</p>
            <p className="text-sm sm:text-base">{terms.sec3P2}</p>
            <p className="text-sm sm:text-base">{terms.sec3P3}</p>
            <p className="text-sm sm:text-base">{terms.sec3P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec4Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec4P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{terms.sec4Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{terms.sec4Bullet1}</li>
              <li>{terms.sec4Bullet2}</li>
              <li>{terms.sec4Bullet3}</li>
              <li>{terms.sec4Bullet4}</li>
              <li>{terms.sec4Bullet5}</li>
              <li>{terms.sec4Bullet6}</li>
              <li>{terms.sec4Bullet7}</li>
              <li>{terms.sec4Bullet8}</li>
            </ul>
            <p className="text-sm sm:text-base">{terms.sec4P3}</p>
            <p className="text-sm sm:text-base">{terms.sec4P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec5Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec5P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{terms.sec5Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{terms.sec5Bullet1}</li>
              <li>{terms.sec5Bullet2}</li>
              <li>{terms.sec5Bullet3}</li>
              <li>{terms.sec5Bullet4}</li>
              <li>{terms.sec5Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{terms.sec5P3}</p>
            <p className="text-sm sm:text-base">{terms.sec5P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec6Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec6P1}</p>
            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{terms.sec6Sub1}</h3>
            <p className="text-sm sm:text-base">{terms.sec6P2}</p>
            <p className="text-sm sm:text-base">{terms.sec6P3}</p>
            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{terms.sec6Sub2}</h3>
            <p className="text-sm sm:text-base">{terms.sec6P4}</p>
            <p className="text-sm sm:text-base">{terms.sec6P5}</p>
            <p className="text-sm sm:text-base">{terms.sec6P6}</p>
            <p className="text-sm sm:text-base">{terms.sec6P7}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec7Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec7P1}</p>
            <p className="text-sm sm:text-base">{terms.sec7P2}</p>
            <p className="text-sm sm:text-base">{terms.sec7P3}</p>
            <p className="text-sm sm:text-base">{terms.sec7P4}</p>
            <p className="text-sm sm:text-base">{terms.sec7P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec8Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec8P1}</p>
            <p className="text-sm sm:text-base">{terms.sec8P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{terms.sec8Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{terms.sec8Bullet1}</li>
              <li>{terms.sec8Bullet2}</li>
              <li>{terms.sec8Bullet3}</li>
              <li>{terms.sec8Bullet4}</li>
              <li>{terms.sec8Bullet5}</li>
              <li>{terms.sec8Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{terms.sec8P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec9Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec9P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{terms.sec9Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{terms.sec9Bullet1}</li>
              <li>{terms.sec9Bullet2}</li>
              <li>{terms.sec9Bullet3}</li>
              <li>{terms.sec9Bullet4}</li>
              <li>{terms.sec9Bullet5}</li>
              <li>{terms.sec9Bullet6}</li>
              <li>{terms.sec9Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{terms.sec9P3}</p>
            <p className="text-sm sm:text-base">{terms.sec9P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec10Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec10P1}</p>
            <p className="text-sm sm:text-base">{terms.sec10P2}</p>
            <p className="text-sm sm:text-base">{terms.sec10P3}</p>
            <p className="text-sm sm:text-base">{terms.sec10P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec11Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec11P1}</p>
            <p className="text-sm sm:text-base">{terms.sec11P2}</p>
            <p className="text-sm sm:text-base">{terms.sec11P3}</p>
            <p className="text-sm sm:text-base">{terms.sec11P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec12Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec12P1}</p>
            <p className="text-sm sm:text-base">{terms.sec12P2}</p>
            <p className="text-sm sm:text-base">{terms.sec12P3}</p>
            <p className="text-sm sm:text-base">{terms.sec12P4}</p>
            <p className="text-sm sm:text-base">{terms.sec12P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec13Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec13P1}</p>
            <p className="text-sm sm:text-base">{terms.sec13P2}</p>
            <p className="text-sm sm:text-base">{terms.sec13P3}</p>
            <p className="text-sm sm:text-base">{terms.sec13P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec14Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec14P1}</p>
            <p className="text-sm sm:text-base">{terms.sec14P2}</p>
            <p className="text-sm sm:text-base">{terms.sec14P3}</p>
            <p className="text-sm sm:text-base">{terms.sec14P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec15Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec15P1}</p>
            <p className="text-sm sm:text-base">{terms.sec15P2}</p>
            <p className="text-sm sm:text-base">{terms.sec15P3}</p>
            <p className="text-sm sm:text-base">{terms.sec15P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec16Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec16P1}</p>
            <p className="text-sm sm:text-base">{terms.sec16P2}</p>
            <p className="text-sm sm:text-base">{terms.sec16P3}</p>
            <p className="text-sm sm:text-base">{terms.sec16P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec17Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec17P1}</p>
            <p className="text-sm sm:text-base">{terms.sec17P2}</p>
            <p className="text-sm sm:text-base">{terms.sec17P3}</p>
            <p className="text-sm sm:text-base">{terms.sec17P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec18Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec18P1}</p>
            <p className="text-sm sm:text-base">{terms.sec18P2}</p>
            <p className="text-sm sm:text-base">{terms.sec18P3}</p>
            <p className="text-sm sm:text-base">{terms.sec18P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{terms.sec19Title}</h2>
            <p className="text-sm sm:text-base">{terms.sec19P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{terms.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {terms.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {emailAddress && (
              <p className="text-sm sm:text-base">
                {terms.emailLabel} <a href={getEmailHref(emailAddress)} target={emailAddress.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={emailAddress.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{emailAddress}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{terms.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
