import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trofbur",
  description: "Trofbur — Digital products and software.",
  verification: {
    google: "aCwKfV90-fzhcQ4k6mEWw4u948Orx9zmIhf1FB1Ao10",
  },
  icons: {
    icon: [
      {
        url: "/trofbur-mark.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/trofbur-mark.svg",
    apple: "/trofbur-mark.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
