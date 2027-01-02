"use client";

import { useState, useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Image from "next/image";
import { LocaleMessages } from "@/locales/locales";
import { getEmailHref, subscribeToSiteContacts, SiteContactsConfig } from "@/lib/index";

interface ContactProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Contact({ messages, lang }: ContactProps) {
  const c = messages.directContactPage;
  const [contacts, setContacts] = useState<SiteContactsConfig | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToSiteContacts((data) => {
      setContacts(data);
    });
    return () => unsubscribe();
  }, []);

  // All links come only from Firestore: a missing or empty field means no button.
  const readField = (key: "support-email" | "telegram" | "facebookm" | "discord" | "google-chat") => {
    const value = contacts?.[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const supportEmail = readField("support-email");
  const telegramUrl = readField("telegram");
  const messengerUrl = readField("facebookm");
  const discordUrl = readField("discord");
  const googleChat = readField("google-chat");

  const googleChatUrl = !googleChat || googleChat.includes("://")
    ? googleChat
    : getEmailHref(googleChat, "Google Chat Enquiry", "Hello Trofbur team,\n\n");

  const emailHref = supportEmail
    ? getEmailHref(supportEmail, "Trofbur Enquiry", "Hello Trofbur team,\n\n")
    : "";

  const contactButtons = [
    {
      label: c.emailButton,
      href: emailHref,
      icon: "/contact/mail.svg",
      className: "group border border-black/15 bg-white text-zinc-900 hover:bg-[#0364ff] hover:text-white hover:border-[#0364ff]",
      iconClassName: "brightness-0 group-hover:brightness-100",
    },
    {
      label: c.telegramButton,
      href: telegramUrl,
      external: true,
      icon: "/contact/telegram-rocket.svg",
      className: "bg-[#24A1DE] text-white hover:bg-[#1f8ebd]",
    },
    {
      label: c.messengerButton,
      href: messengerUrl,
      external: true,
      icon: "/contact/messenger-bolt.svg",
      className: "bg-[#0865fe] text-white hover:bg-[#0552d4]",
    },
    {
      label: c.discordButton,
      href: discordUrl,
      external: true,
      icon: "/contact/discord.svg",
      className: "bg-[#5865f2] text-white hover:bg-[#4752c4]",
      iconClassName: "brightness-0 invert",
    },
    {
      label: c.googleChatButton,
      href: googleChatUrl,
      external: googleChatUrl.includes("://"),
      icon: "/contact/google-chat-inner.svg",
      className: "bg-[#00AF57] text-white hover:bg-[#00964a]",
    },
  ].filter((btn) => btn.href !== "");

  return (
    <div className="flex min-h-screen flex-col bg-white text-black antialiased">
      <Header messages={messages} lang={lang} />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-24 flex flex-col justify-center">
        {/* Clean Banner Card matching site layout width */}
        <div className="rounded-3xl border border-[#dbeafe] bg-[#f8fbff] p-8 sm:p-12 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Left Text Content */}
          <div className="space-y-1.5 max-w-xl">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
              {c.heading}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {c.subheading}
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 w-full lg:w-auto">
            {contactButtons.map((btn, i) => (
              <a
                key={btn.icon}
                href={btn.href}
                {...(btn.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`inline-flex items-center justify-center gap-2 sm:gap-2.5 rounded-full px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs cursor-pointer ${
                  i === contactButtons.length - 1 && contactButtons.length % 2 === 1 ? "col-span-2 sm:col-span-1" : ""
                } ${btn.className}`}
              >
                <Image
                  src={btn.icon}
                  alt={btn.label}
                  width={18}
                  height={18}
                  className={`h-4 w-4 sm:h-4.5 sm:w-4.5 transition-all shrink-0 ${btn.iconClassName || ""}`}
                />
                <span className="truncate">{btn.label}</span>
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer messages={messages} lang={lang} />
    </div>
  );
}
