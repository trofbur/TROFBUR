import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/",
        destination: "/en/home",
        permanent: true,
      },
      {
        source: "/en",
        destination: "/en/home",
        permanent: true,
      },
      {
        source: "/bn",
        destination: "/bn/home",
        permanent: true,
      },
      {
        source: "/apps",
        destination: "/en/apps",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/en/projects",
        permanent: true,
      },
      {
        source: "/approach",
        destination: "/en/approach",
        permanent: true,
      },
      {
        source: "/technology",
        destination: "/en/technology",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/en/about",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/en/legal/terms",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/en/legal/privacy",
        permanent: true,
      },
      {
        source: "/refund",
        destination: "/en/legal/refund",
        permanent: true,
      },
      {
        source: "/delivery",
        destination: "/en/legal/delivery",
        permanent: true,
      },
      {
        source: "/support",
        destination: "/en/legal/support",
        permanent: true,
      },
      {
        source: "/license",
        destination: "/en/legal/license",
        permanent: true,
      },
      {
        source: "/aup",
        destination: "/en/legal/aup",
        permanent: true,
      },
      {
        source: "/disclaimer",
        destination: "/en/legal/disclaimer",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
