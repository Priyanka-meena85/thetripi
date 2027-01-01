import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel preview: `vercel-build` seeds a SQLite snapshot at build time; ship it with the
  // server functions so pages can read it (read-only there; writes need a hosted database).
  ...(process.env.VERCEL ? { outputFileTracingIncludes: { "/**": ["./dev.db"] } } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "thumb.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;
