import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Ramayana is a self-contained page in public/stories/ramayana.
  async rewrites() {
    return [
      { source: "/stories/ramayana", destination: "/stories/ramayana/index.html" },
    ];
  },
};

export default nextConfig;
