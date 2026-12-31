"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LocaleMessages } from "@/locales/locales";

interface TechProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Technology({ messages, lang }: TechProps) {
  const technologies = messages.technologies || [];
  const techPage = messages.techPage;
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: techPage.filterAll },
    { id: "languages", label: techPage.filterLanguages },
    { id: "markup", label: techPage.filterMarkup },
    { id: "libraries", label: techPage.filterLibraries },
    { id: "frameworks", label: techPage.filterFrameworks },
    { id: "runtime", label: techPage.filterRuntimes },
  ];

  const filteredTechnologies =
    activeCategory === "all"
      ? categories.flatMap((cat) => technologies.filter((tech) => tech.group === cat.id))
      : technologies.filter((tech) => tech.group === activeCategory);

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 md:px-12 lg:px-16 py-16">
        {/* Page Hero Header */}
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-950">
            {techPage.heading}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            {techPage.subheading}
          </p>
        </div>

        {/* Engineering Pillars Section */}
        <div className="mb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] mb-5 font-bold text-lg">
              01
            </div>
            <h3 className="text-lg font-bold text-zinc-950 mb-2">{techPage.pillar1Title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{techPage.pillar1Desc}</p>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] mb-5 font-bold text-lg">
              02
            </div>
            <h3 className="text-lg font-bold text-zinc-950 mb-2">{techPage.pillar2Title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{techPage.pillar2Desc}</p>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/70 p-8 shadow-xs transition-colors duration-300 hover:border-[#0364ff]/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] mb-5 font-bold text-lg">
              03
            </div>
            <h3 className="text-lg font-bold text-zinc-950 mb-2">{techPage.pillar3Title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{techPage.pillar3Desc}</p>
          </div>
        </div>

        {/* Section Divider / Subheader: Development Stack & Languages */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
            {messages.home.techSectionTitle}
          </h2>
          <p className="mt-2 text-sm text-zinc-600">{messages.home.techSectionSub}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#0364ff] text-white shadow-xs"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {filteredTechnologies.map((tech) => (
            <div
              key={tech.id}
              className="group rounded-3xl border border-black/10 bg-zinc-50/50 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff]">
                    <Image
                      src={tech.icon}
                      alt={tech.name}
                      width={32}
                      height={32}
                      className="h-8 w-8"
                    />
                  </div>
                  <span className="rounded-full bg-[#0364ff]/10 px-3 py-1 text-xs font-semibold text-[#0364ff]">
                    {tech.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-zinc-950 mb-2.5">{tech.name}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{tech.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Supported OS & Real-Time Hardware Testing Environment Section */}
        <div className="mb-20 rounded-3xl border border-black/10 bg-zinc-50/60 p-8 sm:p-12 shadow-xs">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              {techPage.osSectionTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              {techPage.osSectionSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Windows 11 Card */}
            <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs">
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff]">
                  <Image
                    src="/technologies/windows-11.svg"
                    alt="Windows 11"
                    width={32}
                    height={32}
                    className="h-8 w-8"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 border border-emerald-500/20">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {techPage.osBadge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 mb-2.5">{techPage.windowsTitle}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{techPage.windowsDesc}</p>
            </div>

            {/* Android Card */}
            <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 transition-colors duration-300 hover:border-[#0364ff]/40 shadow-xs">
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff]">
                  <Image
                    src="/technologies/android.svg"
                    alt="Android"
                    width={32}
                    height={32}
                    className="h-8 w-8"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 border border-emerald-500/20">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {techPage.osBadge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-zinc-950 mb-2.5">{techPage.androidTitle}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{techPage.androidDesc}</p>
            </div>
          </div>
        </div>

        {/* Call to Action (CTA) Section */}
        <div className="rounded-3xl border border-[#0364ff]/20 bg-[#0364ff]/5 p-8 sm:p-12 text-center shadow-xs">
          <h3 className="text-2xl font-extrabold text-zinc-950 sm:text-3xl mb-3">
            {techPage.ctaTitle}
          </h3>
          <p className="mt-2 max-w-2xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed mb-8">
            {techPage.ctaDesc}
          </p>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center justify-center rounded-full bg-[#0364ff] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#0057e7] active:scale-95 shadow-md"
          >
            {techPage.ctaButton}
          </Link>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
