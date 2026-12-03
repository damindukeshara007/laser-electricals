import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content-Security-Policy
 *
 * No nonces: a nonce-based CSP forces every route to render dynamically, which
 * conflicts with the static-first rule in CLAUDE.md. Next.js emits inline
 * bootstrap scripts, so `script-src` needs 'unsafe-inline' for static pages.
 * Everything else stays locked to same-origin.
 *
 * - Fonts are self-hosted by next/font, so `font-src 'self'` is enough.
 * - JSON-LD (`<script type="application/ld+json">`) is data, not executed,
 *   so it is not affected by `script-src`.
 * - If /contact later embeds a map, add the provider to `frame-src` here.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Breaks http://localhost in some browsers, so production only.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    // HSTS is ignored over plain HTTP, so this is safe in dev.
    // `preload` is deliberately omitted: submit to the preload list only once
    // every subdomain is confirmed HTTPS-only.
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Cache Components (scaffold default) disallows `export const dynamic`,
  // which CLAUDE.md requires (`force-static`) on marketing/service pages.
  // Left off on purpose.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
