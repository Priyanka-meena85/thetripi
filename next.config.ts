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
  async redirects() {
    // The client's spelling is "Chalo Pahadon Mein"; keep the old link working.
    return [
      { source: "/packages/chalo-phadon-mein", destination: "/packages/chalo-pahadon-mein", permanent: true },
      // TheTripi doesn't sell flights or hotels on their own; those requests go through a custom trip.
      { source: "/flight-booking", destination: "/customize-trip", permanent: true },
      { source: "/hotel-booking", destination: "/customize-trip", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Minimal CSP that doesn't need nonces: no framing (clickjacking), no plugins,
          // no <base> hijack, forms only post back to this site.
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/oddk35ca/**",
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
