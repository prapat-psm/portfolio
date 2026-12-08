import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

// Script/style CSP is left out on purpose: Next.js and the Payload admin rely on
// inline scripts, so a strict CSP needs nonces. These headers are safe for both.
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Optimizing a cover means pulling a multi-MB original through Payload (~5s), so keep the
    // result for 31 days instead of the 4 hour default. Payload gives a replaced file a new
    // filename, so a new upload still gets a new URL.
    minimumCacheTTL: 2678400,
  },
  experimental: {
    // Two root layouts (site and Payload admin), so unmatched URLs need app/global-not-found.tsx
    globalNotFound: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withPayload(nextConfig);
