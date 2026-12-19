import type { NextConfig } from "next";

// /styleguide exists only outside production: its page file is page.dev.tsx,
// and the "dev.tsx" page extension is dropped when SITE_ENV=production.
const pageExtensions = ["tsx", "ts"];
if (process.env.SITE_ENV !== "production") pageExtensions.push("dev.tsx");

const nextConfig: NextConfig = {
  pageExtensions,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // Two root layouts (lang="pl" and lang="en") need a global 404.
    globalNotFound: true,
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
