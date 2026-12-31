"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";
import { subscribeToSupportEmail, useWebsiteUrl, getEmailHref } from "@/lib/index";

interface DeliveryProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Delivery({ messages, lang }: DeliveryProps) {
  const delivery = messages.deliveryPage;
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
            {delivery.heading}
          </h1>
          <p className="mt-4 text-sm sm:text-base font-semibold text-zinc-500">
            {delivery.lastUpdated}
          </p>
        </div>

        {/* Content Box */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12 space-y-8 text-zinc-700 leading-relaxed shadow-xs">
          <p className="text-sm sm:text-base">{delivery.intro1}</p>
          <p className="text-sm sm:text-base">{delivery.intro2}</p>
          <p className="text-sm sm:text-base">{delivery.intro3}</p>
          <p className="text-sm sm:text-base">{delivery.intro4}</p>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec1Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec1P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec1Bullet1}</li>
              <li>{delivery.sec1Bullet2}</li>
              <li>{delivery.sec1Bullet3}</li>
              <li>{delivery.sec1Bullet4}</li>
              <li>{delivery.sec1Bullet5}</li>
              <li>{delivery.sec1Bullet6}</li>
              <li>{delivery.sec1Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec1P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec2Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec2P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec2Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec2Bullet1}</li>
              <li>{delivery.sec2Bullet2}</li>
              <li>{delivery.sec2Bullet3}</li>
              <li>{delivery.sec2Bullet4}</li>
              <li>{delivery.sec2Bullet5}</li>
              <li>{delivery.sec2Bullet6}</li>
              <li>{delivery.sec2Bullet7}</li>
              <li>{delivery.sec2Bullet8}</li>
              <li>{delivery.sec2Bullet9}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec2P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec2P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec3Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec3P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec3P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec3P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec3P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec4Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec4P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec4P2}</p>
            <div className="space-y-4 pl-2">
              <div>
                <h3 className="text-base font-bold text-zinc-900">{delivery.sec4Stage1Title}</h3>
                <p className="text-sm sm:text-base text-zinc-700">{delivery.sec4Stage1Desc}</p>
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900">{delivery.sec4Stage2Title}</h3>
                <p className="text-sm sm:text-base text-zinc-700">{delivery.sec4Stage2Desc}</p>
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900">{delivery.sec4Stage3Title}</h3>
                <p className="text-sm sm:text-base text-zinc-700">{delivery.sec4Stage3Desc}</p>
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900">{delivery.sec4Stage4Title}</h3>
                <p className="text-sm sm:text-base text-zinc-700">{delivery.sec4Stage4Desc}</p>
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-900">{delivery.sec4Stage5Title}</h3>
                <p className="text-sm sm:text-base text-zinc-700">{delivery.sec4Stage5Desc}</p>
              </div>
            </div>
            <p className="text-sm sm:text-base pt-2">{delivery.sec4P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec5Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec5P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec5P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec5Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec5Bullet1}</li>
              <li>{delivery.sec5Bullet2}</li>
              <li>{delivery.sec5Bullet3}</li>
              <li>{delivery.sec5Bullet4}</li>
              <li>{delivery.sec5Bullet5}</li>
              <li>{delivery.sec5Bullet6}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec5P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec6Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec6P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec6P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec6Sub}</p>
            <div className="space-y-3 pl-2">
              <div>
                <span className="font-bold text-zinc-900">{delivery.sec6Class1Title}</span>{" "}
                <span className="text-zinc-700">{delivery.sec6Class1Desc}</span>
              </div>
              <div>
                <span className="font-bold text-zinc-900">{delivery.sec6Class2Title}</span>{" "}
                <span className="text-zinc-700">{delivery.sec6Class2Desc}</span>
              </div>
              <div>
                <span className="font-bold text-zinc-900">{delivery.sec6Class3Title}</span>{" "}
                <span className="text-zinc-700">{delivery.sec6Class3Desc}</span>
              </div>
            </div>
            <p className="text-sm sm:text-base pt-2">{delivery.sec6P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec6P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec7Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec7P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec7P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec7P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec7P4}</p>
            <p className="text-sm sm:text-base">{delivery.sec7P5}</p>
            <p className="text-sm sm:text-base">{delivery.sec7P6}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec8Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec8P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec8Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec8Bullet1}</li>
              <li>{delivery.sec8Bullet2}</li>
              <li>{delivery.sec8Bullet3}</li>
              <li>{delivery.sec8Bullet4}</li>
              <li>{delivery.sec8Bullet5}</li>
              <li>{delivery.sec8Bullet6}</li>
              <li>{delivery.sec8Bullet7}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec8P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec8P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec8P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec9Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec9P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec9Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec9Bullet1}</li>
              <li>{delivery.sec9Bullet2}</li>
              <li>{delivery.sec9Bullet3}</li>
              <li>{delivery.sec9Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec9P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec9P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec9P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec10Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec10P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec10P2}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec10Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec10Bullet1}</li>
              <li>{delivery.sec10Bullet2}</li>
              <li>{delivery.sec10Bullet3}</li>
              <li>{delivery.sec10Bullet4}</li>
              <li>{delivery.sec10Bullet5}</li>
              <li>{delivery.sec10Bullet6}</li>
              <li>{delivery.sec10Bullet7}</li>
              <li>{delivery.sec10Bullet8}</li>
              <li>{delivery.sec10Bullet9}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec10P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec10P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec11Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec11P1}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec11Bullet1}</li>
              <li>{delivery.sec11Bullet2}</li>
              <li>{delivery.sec11Bullet3}</li>
              <li>{delivery.sec11Bullet4}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec11P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec11P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec11P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec12Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec12P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec12Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec12Bullet1}</li>
              <li>{delivery.sec12Bullet2}</li>
              <li>{delivery.sec12Bullet3}</li>
              <li>{delivery.sec12Bullet4}</li>
              <li>{delivery.sec12Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec12P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec12P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec13Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec13P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec13P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec13Bullet1}</li>
              <li>{delivery.sec13Bullet2}</li>
              <li>{delivery.sec13Bullet3}</li>
              <li>{delivery.sec13Bullet4}</li>
              <li>{delivery.sec13Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec13P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec13P4}</p>
            <p className="text-sm sm:text-base">{delivery.sec13P5}</p>
            <p className="text-sm sm:text-base">{delivery.sec13P6}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec14Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec14P1}</p>
            <p className="text-sm sm:text-base font-medium text-zinc-900">{delivery.delSec14Sub}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec14Bullet1}</li>
              <li>{delivery.sec14Bullet2}</li>
              <li>{delivery.sec14Bullet3}</li>
              <li>{delivery.sec14Bullet4}</li>
              <li>{delivery.sec14Bullet5}</li>
              <li>{delivery.sec14Bullet6}</li>
              <li>{delivery.sec14Bullet7}</li>
              <li>{delivery.sec14Bullet8}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec14P2}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec15Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec15P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec15P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec15P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec15P4}</p>
            <p className="text-sm sm:text-base">{delivery.sec15P5}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec16Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec16P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec16P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec16P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec16P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec17Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec17P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec17P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec17P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec17P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec18Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec18P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec18P2}</p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>{delivery.sec18Bullet1}</li>
              <li>{delivery.sec18Bullet2}</li>
              <li>{delivery.sec18Bullet3}</li>
              <li>{delivery.sec18Bullet4}</li>
              <li>{delivery.sec18Bullet5}</li>
            </ul>
            <p className="text-sm sm:text-base">{delivery.sec18P3}</p>
            <p className="text-sm sm:text-base">{delivery.sec18P4}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec19Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec19P1}</p>
            <p className="text-sm sm:text-base">{delivery.sec19P2}</p>
            <p className="text-sm sm:text-base">{delivery.sec19P3}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-zinc-950">{delivery.sec20Title}</h2>
            <p className="text-sm sm:text-base">{delivery.sec20P1}</p>
            <p className="text-sm sm:text-base font-semibold text-zinc-900">{delivery.companyName}</p>
            {websiteUrl && (
              <p className="text-sm sm:text-base">
                {delivery.websiteLabel} <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#0364ff] font-semibold hover:underline">{websiteUrl}</a>
              </p>
            )}
            {supportEmail && (
              <p className="text-sm sm:text-base">
                {delivery.supportEmailLabel} <a href={getEmailHref(supportEmail)} target={supportEmail.toLowerCase().includes("@gmail.com") ? "_blank" : undefined} rel={supportEmail.toLowerCase().includes("@gmail.com") ? "noopener noreferrer" : undefined} className="text-[#0364ff] font-semibold hover:underline">{supportEmail}</a>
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
            <p className="text-sm sm:text-base font-medium italic text-zinc-600">{delivery.conclusion}</p>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
