import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";
import { LocaleMessages } from "@/locales/locales";

interface AboutProps {
  messages: LocaleMessages;
  lang: string;
}

export default function About({ messages, lang }: AboutProps) {
  const aboutPage = messages.aboutPage;

  const pillars = [
    { title: aboutPage.p1Title, desc: aboutPage.p1Desc },
    { title: aboutPage.p2Title, desc: aboutPage.p2Desc },
    { title: aboutPage.p3Title, desc: aboutPage.p3Desc },
    { title: aboutPage.p4Title, desc: aboutPage.p4Desc },
  ];

  const capabilities = [
    { title: aboutPage.s1Title, desc: aboutPage.s1Desc },
    { title: aboutPage.s2Title, desc: aboutPage.s2Desc },
    { title: aboutPage.s3Title, desc: aboutPage.s3Desc },
    { title: aboutPage.s4Title, desc: aboutPage.s4Desc },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-24">
        {/* Page Hero Header */}
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-950">
            {aboutPage.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            {aboutPage.subheading}
          </p>
        </div>

        {/* Story & Mission 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs">
            <div>
              <h3 className="text-2xl font-bold text-zinc-950 mb-4">{aboutPage.storyTitle}</h3>
              <p className="text-base text-zinc-600 leading-relaxed">{aboutPage.storyDesc}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-10 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs">
            <div>
              <h3 className="text-2xl font-bold text-zinc-950 mb-4">{aboutPage.missionTitle}</h3>
              <p className="text-base text-zinc-600 leading-relaxed">{aboutPage.missionDesc}</p>
            </div>
          </div>
        </div>

        {/* Engineering Pillars Grid */}
        <div className="mb-20">
          <div className="mb-10 text-left">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              {aboutPage.pillarsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] font-extrabold text-lg mb-6">
                    0{i + 1}
                  </div>
                  <h3 className="text-lg font-bold text-zinc-950 mb-3">{p.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Capabilities Grid */}
        <div className="mb-20">
          <div className="mb-10 text-left">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              {aboutPage.servicesTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((c, i) => (
              <div
                key={i}
                className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs"
              >
                <div>
                  <h3 className="text-lg font-bold text-zinc-950 mb-3">{c.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl border border-[#0364ff]/20 bg-gradient-to-br from-[#0364ff]/5 to-[#0364ff]/10 p-8 sm:p-14 shadow-sm w-full">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold text-zinc-950 sm:text-3xl md:text-4xl mb-3">
                {aboutPage.ctaTitle}
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {aboutPage.ctaDesc}
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center justify-center rounded-full bg-[#0364ff] px-9 py-4 text-sm font-semibold text-white transition-all hover:bg-[#0057e7] active:scale-95 shadow-lg shadow-[#0364ff]/25"
              >
                {aboutPage.ctaButton}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
