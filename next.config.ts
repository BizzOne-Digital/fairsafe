import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // The Classes section was removed; send old links to the home page.
  async redirects() {
    return [
      { source: "/classes", destination: "/", permanent: false },
      { source: "/classes/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
