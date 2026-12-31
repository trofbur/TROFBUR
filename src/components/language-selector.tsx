"use client";

import Image from "next/image";
import { isLocale } from "@/locales/locales";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface LanguageSelectorProps {
  lang: string;
}

const languages = [
  { code: "bn", name: "বাংলা", label: "BN" },
  { code: "en", name: "English", label: "EN" },
];

export default function LanguageSelector({ lang }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: string) => {
    setIsOpen(false);
    if (code === lang) return;
    const segments = pathname.split("/");
    if (segments.length > 1 && isLocale(segments[1])) {
      segments[1] = code;
      const newPath = segments.join("/");
      router.replace(newPath);
    } else {
      const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
      router.replace(`/${code}${cleanPath}`);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-black/15 bg-white px-3 text-xs font-semibold text-black transition-all hover:bg-zinc-50 hover:border-black/30 focus:outline-none cursor-pointer"
        aria-expanded={isOpen}
        aria-label="Language selection"
      >
        <Image
          src="/ui/translate.svg"
          alt="Translate"
          width={18}
          height={18}
          className="h-4.5 w-4.5 text-black"
        />
        <span>{lang.toUpperCase()}</span>
        <Image
          src="/ui/chevron.svg"
          alt="Toggle dropdown"
          width={16}
          height={16}
          className={`h-4 w-4 text-zinc-600 transition-transform duration-200 ${
            isOpen ? "-rotate-90" : "rotate-90"
          }`}
        />
      </button>

      {/* Solid White Dropdown Menu (No glass effect) */}
      <div
        aria-hidden={!isOpen}
        className={`absolute right-0 mt-3 w-36 rounded-2xl bg-white border border-black/15 p-1.5 shadow-xl z-50 transition-all duration-200 ease-out origin-top-right ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto visible"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none invisible"
        }`}
      >
        {/* Speech Bubble Arrow */}
        <div
          className="absolute -top-[6.70px] right-5 h-3 w-3 rotate-45 border-l border-t border-black/15 bg-white"
        />

        <div className="relative z-10 space-y-1">
          {languages.map((item) => (
            <button
              key={item.code}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => handleSelect(item.code)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                item.code === lang
                  ? "bg-[#0364ff] text-white font-semibold"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-black"
              }`}
            >
              <span>{item.name}</span>
              {item.code === lang && (
                <Image
                  src="/ui/check.svg"
                  alt="Selected"
                  width={16}
                  height={16}
                  className="h-4 w-4 brightness-0 invert"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
