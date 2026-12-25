import type { NextConfig } from "next";

// Tells browsers not to guess file types, not to let other sites frame ours, and never to offer the camera, microphone or location.
const SECURITY = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY }];
  },
  // The Ramayana is a self-contained page in public/stories/ramayana.
  async rewrites() {
    return [
      { source: "/stories/ramayana", destination: "/stories/ramayana/index.html" },
    ];
  },
};

export default nextConfig;
