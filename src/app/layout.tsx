import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://trofbur.pntr.dev";

export const metadata: Metadata = {
  title: "Trofbur — Apps, Web & Digital Tools",
  description: "Trofbur is an independent software and digital technology studio. We develop our own products and build custom projects for clients: applications, web solutions, APIs, and digital tools.",
  metadataBase: new URL(siteUrl),
  verification: {
    google: "aCwKfV90-fzhcQ4k6mEWw4u948Orx9zmIhf1FB1Ao10",
  },
  openGraph: {
    title: "Trofbur — Apps, Web & Digital Tools",
    description: "Trofbur is an independent software and digital technology studio. We develop our own products and build custom projects for clients.",
    url: siteUrl,
    siteName: "Trofbur",
    images: [
      {
        url: "/trofbur-logo.png",
        width: 512,
        height: 512,
        alt: "Trofbur Logo",
      },
    ],
    locale: "en_US",
    type: "website",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Trofbur",
    "alternateName": ["Trofbur Studio", "Trofbur Digital Technology"],
    "url": siteUrl,
    "logo": `${siteUrl}/trofbur-logo.png`
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
