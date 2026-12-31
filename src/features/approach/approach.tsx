import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";

interface ApproachProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Approach({ messages, lang }: ApproachProps) {
  const approachPage = messages.approachPage;

  const steps = [
    { title: approachPage.step1Title, desc: approachPage.step1Desc },
    { title: approachPage.step2Title, desc: approachPage.step2Desc },
    { title: approachPage.step3Title, desc: approachPage.step3Desc },
    { title: approachPage.step4Title, desc: approachPage.step4Desc },
    { title: approachPage.step5Title, desc: approachPage.step5Desc },
  ];

  const guarantees = [
    { title: approachPage.g1Title, desc: approachPage.g1Desc },
    { title: approachPage.g2Title, desc: approachPage.g2Desc },
    { title: approachPage.g3Title, desc: approachPage.g3Desc },
  ];

  const faqs = [
    { q: approachPage.faq1Q, a: approachPage.faq1A },
    { q: approachPage.faq2Q, a: approachPage.faq2A },
    { q: approachPage.faq3Q, a: approachPage.faq3A },
    { q: approachPage.faq4Q, a: approachPage.faq4A },
    { q: approachPage.faq5Q, a: approachPage.faq5A },
    { q: approachPage.faq6Q, a: approachPage.faq6A },
    { q: approachPage.faq7Q, a: approachPage.faq7A },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-24">
        {/* Hero Header */}
        <div className="mb-20 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-950">
            {approachPage.heading}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            {approachPage.subheading}
          </p>
        </div>

        {/* Steps Grid (Completely Stable, Zero Jump/Lift on Hover) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-24">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`group rounded-3xl border border-black/10 bg-zinc-50/50 p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 ${
                idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] font-extrabold text-xl mb-6 transition-colors duration-300 group-hover:bg-[#0364ff] group-hover:text-white">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold text-zinc-950 mb-3">{step.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Core Guarantees Section */}
        <div className="mb-24 rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl font-extrabold text-zinc-950 sm:text-3xl mb-3">
              {approachPage.guaranteesTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">{approachPage.guaranteesSub}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guarantees.map((g, i) => (
              <div key={i} className="rounded-2xl border border-black/10 bg-white p-6 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
                <h3 className="text-lg font-bold text-zinc-950 mb-2">{g.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section (Expanded to 6 comprehensive questions) */}
        <div className="mb-24 rounded-3xl border border-black/10 bg-zinc-50/70 p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl font-extrabold text-zinc-950 sm:text-3xl mb-3">
              {approachPage.faqTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs">
                <div>
                  <h3 className="text-lg font-bold text-zinc-950 mb-3">{faq.q}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion CTA Section */}
        <div className="rounded-3xl border border-[#0364ff]/20 bg-gradient-to-br from-[#0364ff]/5 to-[#0364ff]/10 p-8 sm:p-14 text-center shadow-sm">
          <h3 className="text-2xl font-extrabold text-zinc-950 sm:text-3xl md:text-4xl mb-4">
            {approachPage.ctaTitle}
          </h3>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed mb-8">
            {approachPage.ctaDesc}
          </p>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center justify-center rounded-full bg-[#0364ff] px-9 py-4 text-sm font-semibold text-white transition-all hover:bg-[#0057e7] active:scale-95 shadow-lg shadow-[#0364ff]/25"
          >
            {approachPage.ctaButton}
          </Link>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
