import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/privacy", destination: "/privacy.html" },
      { source: "/support", destination: "/support.html" },
    ];
  },
};

export default nextConfig;
