"use client";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Image from "next/image";
import { LocaleMessages } from "@/locales/locales";

interface ToolsProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Tools({ messages, lang }: ToolsProps) {
  const isBn = lang === "bn";

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 py-16 space-y-12">
        {/* Page Header */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-950">
            {isBn ? "টুলস" : "Tools"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto">
            {isBn
              ? "জটিল কাজ সহজ করার জন্য দরকারী ইউটিলিটি এবং ডিজিটাল টুলস।"
              : "Discover our essential utility tools and automated digital solutions."}
          </p>
        </div>

        {/* TOOLS CONTENT CARD */}
        <div className="rounded-3xl border border-black/10 bg-zinc-50/50 p-8 sm:p-14 text-center shadow-xs max-w-4xl mx-auto">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0364ff]/10 text-[#0364ff] mb-6">
            <Image
              src="/ui/chevron.svg"
              alt="Tools"
              width={32}
              height={32}
              className="h-8 w-8 rotate-90"
              style={{ filter: "brightness(0) saturate(100%) invert(24%) sepia(99%) saturate(7119%) hue-rotate(214deg) brightness(101%) contrast(101%)" }}
            />
          </div>
          <span className="inline-block rounded-full bg-[#0364ff]/10 px-4 py-1.5 text-xs font-bold text-[#0364ff] mb-4">
            {messages.home.comingSoonBadge}
          </span>
          <h2 className="text-xl font-bold text-zinc-950 sm:text-2xl">
            {isBn ? "বর্তমানে কোনো টুলস উপলব্ধ নেই" : "Currently No Tools Available"}
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-zinc-600 leading-relaxed">
            {isBn
              ? "আমরা বর্তমানে দৈনন্দিন প্রয়োজনীয় কাজ সহজ করার জন্য কাস্টম ওয়েব ও ইউটিলিটি টুলস তৈরি করছি। খুব শীঘ্রই টুলসগুলো প্রকাশ করা হবে।"
              : "We are currently developing custom utility and web tools designed to simplify complex workflows. Stay tuned!"}
          </p>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
