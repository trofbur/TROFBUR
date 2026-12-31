"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface PrivacyProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Privacy({ messages, lang }: PrivacyProps) {
  const privacy = messages.privacyPage;
  const [privacyEmail, setPrivacyEmail] = useState("");
  const websiteUrl = useWebsiteUrl();

  useEffect(() => {
    const unsubscribe = subscribeToSupportEmail((email) => {
      if (email) setPrivacyEmail(email);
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
            {privacy.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {privacy.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">
          <p className="text-sm sm:text-base">{privacy.intro1}</p>
          <p className="text-sm sm:text-base">{privacy.intro2}</p>
          <p className="text-sm sm:text-base">{privacy.intro3}</p>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec1Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec1P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec1Bullet1}</li>
              <li>{privacy.sec1Bullet2}</li>
              <li>{privacy.sec1Bullet3}</li>
              <li>{privacy.sec1Bullet4}</li>
              <li>{privacy.sec1Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec1P2}</p>
            <p className="text-sm sm:text-base">{privacy.sec1P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec2Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec2P1}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec2Sub1}</h3>
            <p className="text-sm sm:text-base">{privacy.sec2P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec2SubP}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec2Bullet1}</li>
              <li>{privacy.sec2Bullet2}</li>
              <li>{privacy.sec2Bullet3}</li>
              <li>{privacy.sec2Bullet4}</li>
              <li>{privacy.sec2Bullet5}</li>
              <li>{privacy.sec2Bullet6}</li>
              <li>{privacy.sec2Bullet7}</li>
              <li>{privacy.sec2Bullet8}</li>
              <li>{privacy.sec2Bullet9}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec2P3}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec2Sub2}</h3>
            <p className="text-sm sm:text-base">{privacy.sec2P4}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec2SubP2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec2Auto1}</li>
              <li>{privacy.sec2Auto2}</li>
              <li>{privacy.sec2Auto3}</li>
              <li>{privacy.sec2Auto4}</li>
              <li>{privacy.sec2Auto5}</li>
              <li>{privacy.sec2Auto6}</li>
              <li>{privacy.sec2Auto7}</li>
              <li>{privacy.sec2Auto8}</li>
              <li>{privacy.sec2Auto9}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec2P5}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec2Sub3}</h3>
            <p className="text-sm sm:text-base">{privacy.sec2P6}</p>
            <p className="text-sm sm:text-base">{privacy.sec2P7}</p>
            <p className="text-sm sm:text-base">{privacy.sec2P8}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec2Sub4}</h3>
            <p className="text-sm sm:text-base">{privacy.sec2P9}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec2SubP4}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec2Proj1}</li>
              <li>{privacy.sec2Proj2}</li>
              <li>{privacy.sec2Proj3}</li>
              <li>{privacy.sec2Proj4}</li>
              <li>{privacy.sec2Proj5}</li>
              <li>{privacy.sec2Proj6}</li>
              <li>{privacy.sec2Proj7}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec2P10}</p>
            <p className="text-sm sm:text-base">{privacy.sec2P11}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec3Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec3P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec3Bullet1}</li>
              <li>{privacy.sec3Bullet2}</li>
              <li>{privacy.sec3Bullet3}</li>
              <li>{privacy.sec3Bullet4}</li>
              <li>{privacy.sec3Bullet5}</li>
              <li>{privacy.sec3Bullet6}</li>
              <li>{privacy.sec3Bullet7}</li>
              <li>{privacy.sec3Bullet8}</li>
              <li>{privacy.sec3Bullet9}</li>
              <li>{privacy.sec3Bullet10}</li>
              <li>{privacy.sec3Bullet11}</li>
              <li>{privacy.sec3Bullet12}</li>
              <li>{privacy.sec3Bullet13}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec3P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec4Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec4P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec4Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec4Bullet1}</li>
              <li>{privacy.sec4Bullet2}</li>
              <li>{privacy.sec4Bullet3}</li>
              <li>{privacy.sec4Bullet4}</li>
              <li>{privacy.sec4Bullet5}</li>
              <li>{privacy.sec4Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec4P2}</p>
            <p className="text-sm sm:text-base">{privacy.sec4P3}</p>
            <p className="text-sm sm:text-base">{privacy.sec4P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec5Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec5P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec5P2}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec5Sub1}</h3>
            <p className="text-sm sm:text-base">{privacy.sec5P3}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec5Prov1}</li>
              <li>{privacy.sec5Prov2}</li>
              <li>{privacy.sec5Prov3}</li>
              <li>{privacy.sec5Prov4}</li>
              <li>{privacy.sec5Prov5}</li>
              <li>{privacy.sec5Prov6}</li>
              <li>{privacy.sec5Prov7}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec5P4}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec5Sub2}</h3>
            <p className="text-sm sm:text-base">{privacy.sec5P5}</p>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec5Sub3}</h3>
            <p className="text-sm sm:text-base">{privacy.sec5P6}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec5Legal1}</li>
              <li>{privacy.sec5Legal2}</li>
              <li>{privacy.sec5Legal3}</li>
              <li>{privacy.sec5Legal4}</li>
              <li>{privacy.sec5Legal5}</li>
            </ul>

            <h3 className="text-lg font-semibold text-zinc-900 mt-4">{privacy.sec5Sub4}</h3>
            <p className="text-sm sm:text-base">{privacy.sec5P7}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec6Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec6P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec6P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec6Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec6Bullet1}</li>
              <li>{privacy.sec6Bullet2}</li>
              <li>{privacy.sec6Bullet3}</li>
              <li>{privacy.sec6Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec6P3}</p>
            <p className="text-sm sm:text-base">{privacy.sec6P4}</p>
            <p className="text-sm sm:text-base">{privacy.sec6P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec7Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec7P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec7Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec7Bullet1}</li>
              <li>{privacy.sec7Bullet2}</li>
              <li>{privacy.sec7Bullet3}</li>
              <li>{privacy.sec7Bullet4}</li>
              <li>{privacy.sec7Bullet5}</li>
              <li>{privacy.sec7Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec7P2}</p>
            <p className="text-sm sm:text-base">{privacy.sec7P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec8Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec8P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec8Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec8Bullet1}</li>
              <li>{privacy.sec8Bullet2}</li>
              <li>{privacy.sec8Bullet3}</li>
              <li>{privacy.sec8Bullet4}</li>
              <li>{privacy.sec8Bullet5}</li>
              <li>{privacy.sec8Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec8P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec9Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec9P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec9P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec10Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec10P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec10P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec11Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec11P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec11P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec12Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec12P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{privacy.sec12Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{privacy.sec12Bullet1}</li>
              <li>{privacy.sec12Bullet2}</li>
              <li>{privacy.sec12Bullet3}</li>
              <li>{privacy.sec12Bullet4}</li>
              <li>{privacy.sec12Bullet5}</li>
              <li>{privacy.sec12Bullet6}</li>
              <li>{privacy.sec12Bullet7}</li>
              <li>{privacy.sec12Bullet8}</li>
            </ul>
            <p className="text-sm sm:text-base">{privacy.sec12P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec13Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec13P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec13P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec14Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec14P1}</p>
            <p className="text-sm sm:text-base">{privacy.sec14P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{privacy.sec15Title}</h2>
            <p className="text-sm sm:text-base">{privacy.sec15P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{privacy.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {privacy.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {privacyEmail && (
              <p className="text-sm sm:text-base">
                {privacy.privacyEmailLabel} <a href={getEmailHref(privacyEmail)} target={privacyEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={privacyEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{privacyEmail}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{privacy.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
