import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The seed data uses Unsplash. Add other image hosts here.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
