"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface SupportProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Support({ messages, lang }: SupportProps) {
  const support = messages.supportPage;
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
            {support.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {support.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">
          <p className="text-sm sm:text-base">{support.intro1}</p>
          <p className="text-sm sm:text-base">{support.intro2}</p>
          <p className="text-sm sm:text-base">{support.intro3}</p>
          <p className="text-sm sm:text-base">{support.intro4}</p>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec1Title}</h2>
            <p className="text-sm sm:text-base">{support.sec1P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec1Bullet1}</li>
              <li>{support.sec1Bullet2}</li>
              <li>{support.sec1Bullet3}</li>
              <li>{support.sec1Bullet4}</li>
              <li>{support.sec1Bullet5}</li>
              <li>{support.sec1Bullet6}</li>
              <li>{support.sec1Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec1P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec2Title}</h2>
            <p className="text-sm sm:text-base">{support.sec2P1}</p>

            <div className="space-y-3 pt-2">
              <h3 className="text-base font-bold text-zinc-900">{support.sec2Sub1Title}</h3>
              <p className="text-sm sm:text-base text-zinc-700">{support.sec2Sub1Desc}</p>
              <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec2Sub}</p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                <li>{support.sec2Bullet1}</li>
                <li>{support.sec2Bullet2}</li>
                <li>{support.sec2Bullet3}</li>
                <li>{support.sec2Bullet4}</li>
                <li>{support.sec2Bullet5}</li>
              </ul>
              <p className="text-sm sm:text-base">{support.sec2P2}</p>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-base font-bold text-zinc-900">{support.sec2Sub2Title}</h3>
              <p className="text-sm sm:text-base text-zinc-700">{support.sec2P3}</p>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                <li>{support.sec2General1}</li>
                <li>{support.sec2General2}</li>
                <li>{support.sec2General3}</li>
                <li>{support.sec2General4}</li>
                <li>{support.sec2General5}</li>
                <li>{support.sec2General6}</li>
              </ul>
              <p className="text-sm sm:text-base">{support.sec2P4}</p>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-base font-bold text-zinc-900">{support.sec2Sub3Title}</h3>
              <p className="text-sm sm:text-base text-zinc-700">{support.sec2P5}</p>
              <p className="text-sm sm:text-base text-zinc-700">{support.sec2P6}</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec3Title}</h2>
            <p className="text-sm sm:text-base">{support.sec3P1}</p>
            <p className="text-sm sm:text-base">{support.sec3P2}</p>
            <p className="text-sm sm:text-base">{support.sec3P3}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec3Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec3Bullet1}</li>
              <li>{support.sec3Bullet2}</li>
              <li>{support.sec3Bullet3}</li>
              <li>{support.sec3Bullet4}</li>
              <li>{support.sec3Bullet5}</li>
              <li>{support.sec3Bullet6}</li>
              <li>{support.sec3Bullet7}</li>
              <li>{support.sec3Bullet8}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec3P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec4Title}</h2>
            <p className="text-sm sm:text-base">{support.sec4P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec4Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec4Bullet1}</li>
              <li>{support.sec4Bullet2}</li>
              <li>{support.sec4Bullet3}</li>
              <li>{support.sec4Bullet4}</li>
              <li>{support.sec4Bullet5}</li>
              <li>{support.sec4Bullet6}</li>
              <li>{support.sec4Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec4P2}</p>
            <p className="text-sm sm:text-base">{support.sec4P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec5Title}</h2>
            <p className="text-sm sm:text-base">{support.sec5P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec5Sub}</p>
            <div className="space-y-3 pl-2">
              <div>
                <span className="font-bold text-zinc-900">{support.sec5Class1Title}</span>{" "}
                <span className="text-zinc-700">{support.sec5Class1Desc}</span>
              </div>
              <div>
                <span className="font-bold text-zinc-900">{support.sec5Class2Title}</span>{" "}
                <span className="text-zinc-700">{support.sec5Class2Desc}</span>
              </div>
              <div>
                <span className="font-bold text-zinc-900">{support.sec5Class3Title}</span>{" "}
                <span className="text-zinc-700">{support.sec5Class3Desc}</span>
              </div>
              <div>
                <span className="font-bold text-zinc-900">{support.sec5Class4Title}</span>{" "}
                <span className="text-zinc-700">{support.sec5Class4Desc}</span>
              </div>
            </div>
            <p className="text-sm sm:text-base pt-2">{support.sec5P2}</p>
            <p className="text-sm sm:text-base">{support.sec5P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec6Title}</h2>
            <p className="text-sm sm:text-base">{support.sec6P1}</p>

            <div className="space-y-3 pt-2">
              <h3 className="text-base font-bold text-zinc-900">{support.sec6Sub1Title}</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                <li>{support.sec6Free1}</li>
                <li>{support.sec6Free2}</li>
                <li>{support.sec6Free3}</li>
                <li>{support.sec6Free4}</li>
              </ul>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-base font-bold text-zinc-900">{support.sec6Sub2Title}</h3>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                <li>{support.sec6Paid1}</li>
                <li>{support.sec6Paid2}</li>
                <li>{support.sec6Paid3}</li>
                <li>{support.sec6Paid4}</li>
                <li>{support.sec6Paid5}</li>
                <li>{support.sec6Paid6}</li>
                <li>{support.sec6Paid7}</li>
                <li>{support.sec6Paid8}</li>
                <li>{support.sec6Paid9}</li>
              </ul>
            </div>
            <p className="text-sm sm:text-base pt-2">{support.sec6P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec7Title}</h2>
            <p className="text-sm sm:text-base">{support.sec7P1}</p>
            <p className="text-sm sm:text-base">{support.sec7P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec7Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec7Bullet1}</li>
              <li>{support.sec7Bullet2}</li>
              <li>{support.sec7Bullet3}</li>
              <li>{support.sec7Bullet4}</li>
              <li>{support.sec7Bullet5}</li>
              <li>{support.sec7Bullet6}</li>
              <li>{support.sec7Bullet7}</li>
              <li>{support.sec7Bullet8}</li>
              <li>{support.sec7Bullet9}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec7P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec8Title}</h2>
            <p className="text-sm sm:text-base">{support.sec8P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec8Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec8Bullet1}</li>
              <li>{support.sec8Bullet2}</li>
              <li>{support.sec8Bullet3}</li>
              <li>{support.sec8Bullet4}</li>
              <li>{support.sec8Bullet5}</li>
              <li>{support.sec8Bullet6}</li>
              <li>{support.sec8Bullet7}</li>
              <li>{support.sec8Bullet8}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec8P2}</p>
            <p className="text-sm sm:text-base">{support.sec8P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec9Title}</h2>
            <p className="text-sm sm:text-base">{support.sec9P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec9Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec9Bullet1}</li>
              <li>{support.sec9Bullet2}</li>
              <li>{support.sec9Bullet3}</li>
              <li>{support.sec9Bullet4}</li>
              <li>{support.sec9Bullet5}</li>
              <li>{support.sec9Bullet6}</li>
              <li>{support.sec9Bullet7}</li>
              <li>{support.sec9Bullet8}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec9P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec10Title}</h2>
            <p className="text-sm sm:text-base">{support.sec10P1}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec11Title}</h2>
            <p className="text-sm sm:text-base">{support.sec11P1}</p>
            <p className="text-sm sm:text-base">{support.sec11P2}</p>
            <p className="text-sm sm:text-base">{support.sec11P3}</p>
            <p className="text-sm sm:text-base">{support.sec11P4}</p>
            <p className="text-sm sm:text-base">{support.sec11P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec12Title}</h2>
            <p className="text-sm sm:text-base">{support.sec12P1}</p>
            <p className="text-sm sm:text-base">{support.sec12P2}</p>
            <p className="text-sm sm:text-base">{support.sec12P3}</p>
            <p className="text-sm sm:text-base">{support.sec12P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec13Title}</h2>
            <p className="text-sm sm:text-base">{support.sec13P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec13Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec13Bullet1}</li>
              <li>{support.sec13Bullet2}</li>
              <li>{support.sec13Bullet3}</li>
              <li>{support.sec13Bullet4}</li>
              <li>{support.sec13Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec13P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec14Title}</h2>
            <p className="text-sm sm:text-base">{support.sec14P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec14Bullet1}</li>
              <li>{support.sec14Bullet2}</li>
              <li>{support.sec14Bullet3}</li>
              <li>{support.sec14Bullet4}</li>
              <li>{support.sec14Bullet5}</li>
              <li>{support.sec14Bullet6}</li>
              <li>{support.sec14Bullet7}</li>
              <li>{support.sec14Bullet8}</li>
              <li>{support.sec14Bullet9}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec14P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec15Title}</h2>
            <p className="text-sm sm:text-base">{support.sec15P1}</p>
            <p className="text-sm sm:text-base">{support.sec15P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{support.supSec15Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{support.sec15Bullet1}</li>
              <li>{support.sec15Bullet2}</li>
              <li>{support.sec15Bullet3}</li>
              <li>{support.sec15Bullet4}</li>
              <li>{support.sec15Bullet5}</li>
              <li>{support.sec15Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{support.sec15P3}</p>
            <p className="text-sm sm:text-base">{support.sec15P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec16Title}</h2>
            <p className="text-sm sm:text-base">{support.sec16P1}</p>
            <p className="text-sm sm:text-base">{support.sec16P2}</p>
            <p className="text-sm sm:text-base">{support.sec16P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec17Title}</h2>
            <p className="text-sm sm:text-base">{support.sec17P1}</p>
            <p className="text-sm sm:text-base">{support.sec17P2}</p>
            <p className="text-sm sm:text-base">{support.sec17P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{support.sec18Title}</h2>
            <p className="text-sm sm:text-base">{support.sec18P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{support.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {support.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {supportEmail && (
              <p className="text-sm sm:text-base">
                {support.supportEmailLabel} <a href={getEmailHref(supportEmail)} target={supportEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={supportEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{supportEmail}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{support.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
