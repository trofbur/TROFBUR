"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Image from "next/image";
import { LocaleMessages } from "@/locales/locales";

interface ProductsProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Products({ messages, lang }: ProductsProps) {
  const isBn = lang === "bn";

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 py-16 space-y-16">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {isBn ? "প্রডাক্টসমূহ" : "Products"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto">
            {isBn
              ? "আমাদের তৈরি করা এবং আসন্ন সমস্ত অ্যাপস, ইউটিলিটি টুলস এবং সফটওয়্যার প্রজেক্টসমূহ এক নজরে দেখুন।"
              : "Discover our suite of software applications, utility tools, and upcoming software projects."}
          </p>
        </div>

        {/* SECTION 1: OUR APPS & TOOLS */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff]">
              <Image
                src="/ui/mobile.svg"
                alt="Apps & Tools"
                width={20}
                height={20}
                className="h-5 w-5"
                style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">{messages.home.ourAppsTitle}</h2>
              <p className="text-sm text-zinc-600">{messages.home.ourAppsSub}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-12 text-center shadow-xs">
            <span className="inline-block rounded-full bg-[#0364ff]/10 px-4 py-1.5 text-xs font-bold text-[#0364ff] mb-4">
              {messages.home.comingSoonBadge}
            </span>
            <h3 className="text-xl font-bold text-zinc-950 sm:text-2xl">{messages.home.noAppsYetTitle}</h3>
            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed">
              {messages.home.noAppsYetDesc}
            </p>
          </div>
        </section>

        {/* SECTION 2: OUR PROJECTS */}
        <section className="space-y-6 pt-6 border-t border-black/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff]">
              <Image
                src="/ui/projects.svg"
                alt="Projects"
                width={20}
                height={20}
                className="h-5 w-5"
                style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">{messages.home.projectsSectionTitle}</h2>
              <p className="text-sm text-zinc-600">{messages.home.projectsSectionSub}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-12 text-center shadow-xs">
            <span className="inline-block rounded-full bg-[#0364ff]/10 px-4 py-1.5 text-xs font-bold text-[#0364ff] mb-4">
              {messages.home.comingSoonBadge}
            </span>
            <h3 className="text-xl font-bold text-zinc-950 sm:text-2xl">{messages.home.noProjectsYetTitle}</h3>
            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed">
              {messages.home.noProjectsYetDesc}
            </p>
          </div>
        </section>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
