"use client";

import Link from "next/link";
import Image from "next/image";
import { LocaleMessages } from "@/locales/locales";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LanguageSelector from "./language-selector";

interface HeaderProps {
  messages: LocaleMessages;
  lang: string;
}

export default function Header({ messages, lang }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const links = [
    { href: `/${lang}/home`, label: messages.navigation.home },
    { href: `/${lang}/apps`, label: messages.navigation.apps },
    { href: `/${lang}/projects`, label: messages.navigation.projects },
    { href: `/${lang}/approach`, label: messages.navigation.approach },
    { href: `/${lang}/technology`, label: messages.navigation.technology },
    { href: `/${lang}/about`, label: messages.navigation.about },
    { href: `/${lang}/contact`, label: messages.navigation.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/60 bg-white/30 shadow-xs backdrop-blur-[8px] rounded-b-2xl">
      <div className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16">
        {/* Logo */}
        <Link
          aria-label={`Trofbur — ${messages.navigation.home}`}
          className="flex shrink-0 items-center text-black transition-opacity hover:opacity-80"
          href={`/${lang}/home`}
        >
          <Image
            src="/trofbur-wordmark.svg"
            alt="Trofbur"
            width={125}
            height={36}
            className="h-9 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav aria-label={messages.navigation.home} className="hidden lg:block">
          <ul className="flex items-center gap-1.5 rounded-full border border-black/10 bg-zinc-50/80 p-1 backdrop-blur-sm">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold sm:text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-[#0364ff] text-white shadow-xs"
                        : "text-zinc-600 hover:bg-black/5 hover:text-black"
                    }`}
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Side: Language & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          {/* Language Selection Component */}
          <LanguageSelector lang={lang} />

          {/* Mobile Menu Hamburger Button */}
          <div className="relative lg:hidden" ref={mobileMenuRef}>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-black transition-all hover:bg-zinc-50 focus:outline-none cursor-pointer"
              aria-label="Toggle mobile navigation"
              aria-expanded={isMobileMenuOpen}
            >
              <Image
                src="/ui/menu.svg"
                alt="Menu"
                width={18}
                height={18}
                className="h-4.5 w-4.5 brightness-0 opacity-80"
              />
            </button>

            {/* Mobile Navigation Dropdown Menu */}
            <div
              aria-hidden={!isMobileMenuOpen}
              className={`absolute right-0 mt-3 w-48 rounded-2xl bg-white border border-black/15 p-2 shadow-xl z-50 transition-all duration-200 ease-out origin-top-right ${
                isMobileMenuOpen
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible"
                  : "opacity-0 scale-95 -translate-y-2 pointer-events-none invisible"
              }`}
            >
              {/* Speech Bubble Arrow */}
              <div
                className="absolute -top-[6.75px] right-4 h-3 w-3 rotate-45 border-l border-t border-black/15 bg-white"
              />

              <ul className="relative z-10 space-y-1">
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        tabIndex={isMobileMenuOpen ? 0 : -1}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex w-full items-center rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                          isActive
                            ? "bg-[#0364ff] text-white font-semibold"
                            : "text-zinc-700 hover:bg-zinc-100 hover:text-black"
                        }`}
                        href={link.href}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
