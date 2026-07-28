import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js Pages Router i18n routing — the locales Lingo.dev translates into.
  i18n: {
    locales: ["en", "es", "fr", "de"],
    defaultLocale: "en",
  },
};

export default nextConfig;
