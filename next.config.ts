import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  // Lets you open `npm run dev` from another device or VM by IP (for example http://10.0.2.62:3000).
  // Without it Next blocks the hot-reload connection. Dev only: no effect in production.
  allowedDevOrigins: ["10.0.2.62", "10.0.2.2", "192.168.*.*", "10.*.*.*"],
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "(?<vercelHost>.+\\.vercel\\.app)" }],
      destination: "https://summus.co.ke/:path*",
      permanent: true,
    }];
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ],
    }];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
