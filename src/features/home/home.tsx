"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";
import InteractiveDotGrid from "@/components/interactive-dot-grid";
import { LocaleMessages } from "@/locales/locales";

interface HomeProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Home({ messages, lang }: HomeProps) {
  const technologies = messages.technologies || [];

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased selection:bg-[#0364ff] selection:text-white w-full">
      <Header messages={messages} lang={lang} />

      <main className="flex-1 w-full">
        {/* HERO SECTION WITH INTERACTIVE MOUSE-REACTIVE DOT GRID */}
        <section className="relative overflow-hidden border-b border-black/5 bg-white py-12 sm:py-20 lg:py-24 w-full rounded-t-3xl">
          {/* Interactive Mouse-Reactive Canvas Dot Grid */}
          <InteractiveDotGrid />

          <div className="relative z-10 mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
            {/* 2-COLUMN HERO SPLIT LAYOUT */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* LEFT COLUMN: Main Headline */}
              <div className="w-full min-w-0 text-center lg:col-span-7 lg:text-left">
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl/tight break-words">
                  {messages.home.mainTitlePart1}{" "}
                  <span className="text-[#0364ff]">
                    {messages.home.highlight}
                  </span>{" "}
                  {messages.home.mainTitlePart2}
                </h1>
              </div>

              {/* RIGHT COLUMN: Matching Header Glass Card */}
              <div className="w-full min-w-0 lg:col-span-5">
                <div className="group relative w-full overflow-hidden rounded-3xl border border-white/60 bg-white/30 p-6 sm:p-8 shadow-xs backdrop-blur-[8px] transition-all duration-300 hover:border-[#0364ff]/40">
                  <div className="relative z-10 w-full min-w-0 space-y-6">
                    {/* Subtitle Description */}
                    <p className="text-base text-zinc-900 sm:text-lg/relaxed font-medium break-words">
                      {messages.home.subDesc}
                    </p>

                    {/* Quick Capability Tags */}
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-black/10">
                      <span className="rounded-full bg-white/60 border border-white/60 px-3 py-1 text-xs font-semibold text-zinc-900 backdrop-blur-xs">
                        {messages.home.heroFeature1}
                      </span>
                      <span className="rounded-full bg-white/60 border border-white/60 px-3 py-1 text-xs font-semibold text-zinc-900 backdrop-blur-xs">
                        {messages.home.heroFeature2}
                      </span>
                      <span className="rounded-full bg-white/60 border border-white/60 px-3 py-1 text-xs font-semibold text-zinc-900 backdrop-blur-xs">
                        {messages.home.heroFeature3}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/${lang}/products`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0364ff] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0057e7] active:scale-95 cursor-pointer group shadow-sm"
                      >
                        <span>{messages.home.exploreApps}</span>
                        <Image
                          src="/ui/chevron.svg"
                          alt="Arrow"
                          width={16}
                          height={16}
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 brightness-0 invert"
                        />
                      </Link>
                      <Link
                        href={`/${lang}/contact`}
                        className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white/70 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-[#0364ff] hover:text-white hover:border-[#0364ff] active:scale-95 cursor-pointer"
                      >
                        {messages.home.contactUs}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid Capabilities Showcase Matching Header Glass Container */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-6 rounded-2xl border border-white/60 bg-white/30 shadow-xs backdrop-blur-[8px]">
              <div className="group rounded-xl border border-white/50 bg-white/40 p-4 text-left transition-all duration-300 hover:border-[#0364ff]/40 backdrop-blur-xs">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-transparent transition-all duration-300 group-hover:bg-[#0364ff] group-hover:shadow-md">
                  <Image
                    src="/ui/desktop.svg"
                    alt="Desktop"
                    width={26}
                    height={26}
                    className="h-6.5 w-6.5 brightness-0 group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <span className="mt-3 block text-xs font-bold text-black sm:text-sm">
                  {messages.home.heroFeature1}
                </span>
                <span className="mt-1 block text-[11px] text-zinc-600">{messages.home.subTag1}</span>
              </div>

              <div className="group rounded-xl border border-white/50 bg-white/40 p-4 text-left transition-all duration-300 hover:border-[#0364ff]/40 backdrop-blur-xs">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-transparent transition-all duration-300 group-hover:bg-[#0364ff] group-hover:shadow-md">
                  <Image
                    src="/ui/mobile.svg"
                    alt="Mobile"
                    width={26}
                    height={26}
                    className="h-6.5 w-6.5 brightness-0 group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <span className="mt-3 block text-xs font-bold text-black sm:text-sm">
                  {messages.home.heroFeature2}
                </span>
                <span className="mt-1 block text-[11px] text-zinc-600">{messages.home.subTag2}</span>
              </div>

              <div className="group rounded-xl border border-white/50 bg-white/40 p-4 text-left transition-all duration-300 hover:border-[#0364ff]/40 backdrop-blur-xs">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-transparent transition-all duration-300 group-hover:bg-[#0364ff] group-hover:shadow-md">
                  <Image
                    src="/ui/web-solutions.svg"
                    alt="Web Solutions"
                    width={26}
                    height={26}
                    className="h-6.5 w-6.5 brightness-0 group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <span className="mt-3 block text-xs font-bold text-black sm:text-sm">
                  {messages.home.heroFeature3}
                </span>
                <span className="mt-1 block text-[11px] text-zinc-600">{messages.home.subTag3}</span>
              </div>

              <div className="group rounded-xl border border-white/50 bg-white/40 p-4 text-left transition-all duration-300 hover:border-[#0364ff]/40 backdrop-blur-xs">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-transparent transition-all duration-300 group-hover:bg-[#0364ff] group-hover:shadow-md">
                  <Image
                    src="/ui/ai-agents.svg"
                    alt="AI Agents"
                    width={26}
                    height={26}
                    className="h-6.5 w-6.5 brightness-0 group-hover:brightness-0 group-hover:invert transition-all"
                  />
                </div>
                <span className="mt-3 block text-xs font-bold text-black sm:text-sm">
                  {messages.home.heroFeature4}
                </span>
                <span className="mt-1 block text-[11px] text-zinc-600">{messages.home.subTag4}</span>
              </div>
            </div>

            {/* Trust Subtext */}
            <div className="mt-10 flex flex-col items-center gap-1 text-xs text-zinc-500 sm:text-sm">
              <span className="font-semibold text-zinc-800">{messages.home.trustText}</span>
              <span>{messages.home.trustSub}</span>
            </div>
          </div>
        </section>

        {/* SECTION: OUR APPS (CURRENTLY NO APPS YET, COMING SOON) - PLACED BEFORE CAPABILITIES & SERVICES */}
        <section className="border-b border-black/5 py-16 sm:py-20 w-full bg-white">
          <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{messages.home.ourAppsTitle}</h2>
                <p className="mt-2 text-sm text-zinc-600">{messages.home.ourAppsSub}</p>
              </div>
              <Link
                href={`/${lang}/products`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0364ff] hover:underline group cursor-pointer"
              >
                <span>{lang === "bn" ? "প্রডাক্টসমূহ দেখুন" : "Explore Products"}</span>
                <Image
                  src="/ui/chevron.svg"
                  alt="Arrow"
                  width={16}
                  height={16}
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
                />
              </Link>
            </div>
            <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-12 text-center shadow-xs">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] mb-6">
                <Image
                  src="/ui/mobile.svg"
                  alt="Mobile Apps"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                  style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
                />
              </div>
              <span className="inline-block rounded-full bg-[#0364ff]/10 px-4 py-1.5 text-xs font-bold text-[#0364ff] mb-4">
                {messages.home.comingSoonBadge}
              </span>
              <h3 className="text-xl font-bold text-zinc-950 sm:text-2xl">{messages.home.noAppsYetTitle}</h3>
              <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed">
                {messages.home.noAppsYetDesc}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: OUR PROJECTS (CURRENTLY NO PROJECTS YET, COMING SOON) */}
        <section className="border-b border-black/5 py-16 sm:py-20 w-full bg-white">
          <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{messages.home.projectsSectionTitle}</h2>
                <p className="mt-2 text-sm text-zinc-600">{messages.home.projectsSectionSub}</p>
              </div>
              <Link
                href={`/${lang}/products`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0364ff] hover:underline group cursor-pointer"
              >
                <span>{lang === "bn" ? "প্রডাক্টসমূহ দেখুন" : "Explore Products"}</span>
                <Image
                  src="/ui/chevron.svg"
                  alt="Arrow"
                  width={16}
                  height={16}
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
                />
              </Link>
            </div>
            <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-12 text-center shadow-xs">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] mb-6">
                <Image
                  src="/ui/projects.svg"
                  alt="Projects"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                  style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
                />
              </div>
              <span className="inline-block rounded-full bg-[#0364ff]/10 px-4 py-1.5 text-xs font-bold text-[#0364ff] mb-4">
                {messages.home.comingSoonBadge}
              </span>
              <h3 className="text-xl font-bold text-zinc-950 sm:text-2xl">{messages.home.noProjectsYetTitle}</h3>
              <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed">
                {messages.home.noProjectsYetDesc}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION: APPROACH PREVIEW */}
        <section className="border-b border-black/5 py-16 sm:py-20 w-full bg-white">
          <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{messages.home.approachSectionTitle}</h2>
                <p className="mt-2 text-sm text-zinc-600">{messages.home.approachSectionSub}</p>
              </div>
              <Link
                href={`/${lang}/approach`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0364ff] hover:underline group cursor-pointer"
              >
                <span>{messages.navigation.approach}</span>
                <Image
                  src="/ui/chevron.svg"
                  alt="Arrow"
                  width={16}
                  height={16}
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
                />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-black/10 bg-zinc-50/50 p-6 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff] mb-4 font-bold text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-zinc-950 mb-1.5">{messages.home.approachStep1Title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{messages.home.approachStep1Desc}</p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-zinc-50/50 p-6 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff] mb-4 font-bold text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-zinc-950 mb-1.5">{messages.home.approachStep2Title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{messages.home.approachStep2Desc}</p>
              </div>

              <div className="rounded-2xl border border-black/10 bg-zinc-50/50 p-6 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff] mb-4 font-bold text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-zinc-950 mb-1.5">{messages.home.approachStep3Title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{messages.home.approachStep3Desc}</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: TECHNOLOGY PREVIEW SAMPLE */}
        <section className="border-b border-black/5 py-16 sm:py-20 w-full bg-white">
          <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
            <div className="mb-10">
              <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{messages.home.techSectionTitle}</h2>
              <p className="mt-2 text-sm text-zinc-600">{messages.home.techSectionSub}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {technologies.slice(0, 3).map((tech) => {
                return (
                  <div
                    key={tech.id}
                    className="flex items-center gap-3 rounded-2xl border border-black/10 bg-zinc-50/50 px-5 py-4 shadow-xs hover:border-[#0364ff]/40 transition-all"
                  >
                    <Image src={tech.icon} alt={tech.name} width={26} height={26} className="h-6.5 w-6.5" />
                    <span className="text-sm font-semibold text-zinc-900">{tech.name}</span>
                  </div>
                );
              })}
              <Link
                href={`/${lang}/technology`}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#0364ff]/30 bg-[#0364ff]/5 px-6 py-4 text-sm font-semibold text-[#0364ff] hover:bg-[#0364ff] hover:text-white transition-all shadow-xs group cursor-pointer"
              >
                <span>{messages.home.viewAll}</span>
                <Image
                  src="/ui/chevron.svg"
                  alt="Arrow"
                  width={16}
                  height={16}
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:brightness-0 group-hover:invert"
                  style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
                />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 6: ABOUT PREVIEW SAMPLE */}
        <section className="py-16 sm:py-20 w-full bg-white border-t border-black/5">
          <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
                {messages.home.aboutTitle}
              </h2>
            </div>

            <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-12 transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <p className="max-w-3xl text-base text-zinc-600 sm:text-lg leading-relaxed">
                  {messages.home.aboutShortDesc}
                </p>

                <div className="shrink-0">
                  <Link
                    href={`/${lang}/about`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0364ff] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#0057e7] shadow-sm group cursor-pointer"
                  >
                    <span>{messages.home.learnMore}</span>
                    <Image
                      src="/ui/chevron.svg"
                      alt="Arrow"
                      width={16}
                      height={16}
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 brightness-0 invert"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
