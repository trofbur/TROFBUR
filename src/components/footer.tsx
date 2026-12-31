"use client";

import Link from "next/link";
import Image from "next/image";
import { LocaleMessages } from "@/locales/locales";

interface FooterProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Footer({ messages, lang }: FooterProps) {
  const homeMsg = messages.home;
  const nav = messages.navigation;

  return (
    <footer className="w-full border-t border-black/10 bg-white text-black py-10 sm:py-12">
      <div className="mx-auto w-full px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Top Row: Brand & Collections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-8 border-b border-black/5 items-start">
          {/* Brand Logo & Short Desc */}
          <div className="space-y-2 lg:col-span-1">
            <Link
              aria-label="Trofbur"
              href={`/${lang}/home`}
              className="inline-block transition-opacity hover:opacity-80"
            >
              <Image
                src="/trofbur-wordmark.svg"
                alt="Trofbur"
                width={125}
                height={36}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-base text-zinc-600 max-w-sm leading-relaxed">
              {homeMsg.footerDesc}
            </p>
          </div>

          {/* Apps */}
          <div className="space-y-1">
            <Link
              href={`/${lang}/apps`}
              className="inline-block text-base font-bold text-zinc-950 hover:text-[#0364ff] transition-colors"
            >
              {nav.apps}
            </Link>
            <p className="text-sm text-zinc-500 font-medium">
              {homeMsg.noAppsFooter}
            </p>
          </div>

          {/* Projects */}
          <div className="space-y-1">
            <Link
              href={`/${lang}/projects`}
              className="inline-block text-base font-bold text-zinc-950 hover:text-[#0364ff] transition-colors"
            >
              {nav.projects}
            </Link>
            <p className="text-sm text-zinc-500 font-medium">
              {homeMsg.noProjectsFooter}
            </p>
          </div>

          {/* Legal */}
          <div className="space-y-1">
            <span className="inline-block text-base font-bold text-zinc-950">
              {homeMsg.legal}
            </span>
            <ul className="space-y-1 flex flex-col text-sm font-medium text-zinc-600">
              <li>
                <Link
                  href={`/${lang}/legal/terms`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.termsOfService}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/privacy`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/refund`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.refundPolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/delivery`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.deliveryPolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/support`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.supportPolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/license`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.licensePolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/aup`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.acceptableUsePolicy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${lang}/legal/disclaimer`}
                  className="hover:text-[#0364ff] transition-colors"
                >
                  {homeMsg.disclaimerPolicy}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-6 text-center sm:text-left text-base font-medium text-zinc-600">
          <p>{homeMsg.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
