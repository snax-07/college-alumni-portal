import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "www.google.com",        // If image is loaded from Google results (not recommended)
      "www.figma.com",         // Figma's site
      "cdn.figma.com",         // Figma's actual CDN (preferred source for images)
    ],
  },
};

export default nextConfig;