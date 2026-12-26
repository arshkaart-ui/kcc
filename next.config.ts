import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 only accepts qualities listed here.
    qualities: [60, 75, 85],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
