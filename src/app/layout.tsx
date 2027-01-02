import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get("host") || "trofbur.pntr.dev";
  const protocol = headersList.get("x-forwarded-proto") || "https";
  const currentDomain = `${protocol}://${host}`;

  return {
    title: "Trofbur — Apps, Web & Digital Tools",
    description: "Trofbur is an independent software and digital technology studio. We develop our own products and build custom projects for clients: applications, web solutions, APIs, and digital tools.",
    metadataBase: new URL(currentDomain),
    verification: {
      google: "aCwKfV90-fzhcQ4k6mEWw4u948Orx9zmIhf1FB1Ao10",
    },
    openGraph: {
      title: "Trofbur — Apps, Web & Digital Tools",
      description: "Trofbur is an independent software and digital technology studio. We develop our own products and build custom projects for clients.",
      url: currentDomain,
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
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  const host = headersList.get("host") || "trofbur.pntr.dev";
  const protocol = headersList.get("x-forwarded-proto") || "https";
  const currentDomain = `${protocol}://${host}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Trofbur",
    "alternateName": ["Trofbur Studio", "Trofbur Digital Technology"],
    "url": currentDomain,
    "logo": `${currentDomain}/trofbur-logo.png`
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
