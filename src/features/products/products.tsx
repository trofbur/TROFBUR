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
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-950">
            {isBn ? "প্রডাক্টসমূহ" : "Products"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto">
            {isBn
              ? "আমাদের তৈরি করা এবং আসন্ন সমস্ত অ্যাপস, ইউটিলিটি টুলস এবং প্রজেক্টসমূহ এক নজরে দেখুন।"
              : "Discover our suite of applications, utility tools, and upcoming projects."}
          </p>
        </div>

        {/* SECTION 1: APPS */}
        <section id="apps" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff]">
              <Image
                src="/ui/mobile.svg"
                alt="Apps"
                width={20}
                height={20}
                className="h-5 w-5"
                style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {isBn ? "অ্যাপস (Apps)" : "Apps"}
              </h2>
              <p className="text-sm text-zinc-600">
                {isBn
                  ? "উচ্চমানের ডেস্কটপ এবং মোবাইল অ্যাপ্লিকেশনসমূহ"
                  : "High-performance Desktop & Mobile applications"}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-10 text-center shadow-xs">
            <p className="text-sm sm:text-base text-zinc-600">
              {isBn
                ? "আমাদের তৈরি উইন্ডোজ ডেস্কটপ ও অ্যান্ডয়েড অ্যাপ্লিকেশনসমূহ শীঘ্রই প্রকাশ করা হবে।"
                : "Our upcoming Windows desktop and Android mobile applications will be released soon."}
            </p>
          </div>
        </section>

        {/* SECTION 2: TOOLS */}
        <section id="tools" className="scroll-mt-24 space-y-6 pt-6 border-t border-black/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0364ff]/10 text-[#0364ff]">
              <Image
                src="/ui/chevron.svg"
                alt="Tools"
                width={20}
                height={20}
                className="h-5 w-5 rotate-90"
                style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {isBn ? "টুলস (Tools)" : "Tools"}
              </h2>
              <p className="text-sm text-zinc-600">
                {isBn
                  ? "প্রয়োজনীয় ইউটিলিটি এবং অটোমেটেড ডিজিটাল টুলস"
                  : "Essential utility and automated digital tools"}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-10 text-center shadow-xs">
            <p className="text-sm sm:text-base text-zinc-600">
              {isBn
                ? "জটিল কাজ সহজ করার জন্য দরকারী বিভিন্ন ওয়েব ও ডিজিটাল টুলস তৈরি করা হচ্ছে।"
                : "Custom utility tools and web solutions designed to simplify workflows are under development."}
            </p>
          </div>
        </section>

        {/* SECTION 3: PROJECTS */}
        <section id="projects" className="scroll-mt-24 space-y-6 pt-6 border-t border-black/10">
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
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                {isBn ? "প্রজেক্টস (Projects)" : "Projects"}
              </h2>
              <p className="text-sm text-zinc-600">
                {isBn
                  ? "কাস্টম ইনোভেশন এবং সফটওয়্যার প্রজেক্টসমূহ"
                  : "Custom software and digital innovation projects"}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-10 text-center shadow-xs">
            <p className="text-sm sm:text-base text-zinc-600">
              {isBn
                ? "উদ্ভাবনী সফটওয়্যার প্রজেক্ট এবং কাস্টম সলিউশনসমূহ খুব শীঘ্রই এখানে উন্মুক্ত করা হবে।"
                : "Innovative software projects and client solutions will be showcased here soon."}
            </p>
          </div>
        </section>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
