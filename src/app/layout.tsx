import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trofbur",
  description: "Trofbur — Digital products and software.",
  verification: {
    google: "g6xhqpG8Ru1AUx9BZ7hho0xx6e_GFlNL1zsQHAoviYc",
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
