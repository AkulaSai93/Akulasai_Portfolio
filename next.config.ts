import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF is ~20% smaller than WebP; browsers without AVIF get WebP
    formats: ["image/avif", "image/webp"],
    // portfolio images rarely change (new versions get a new file name), so keep optimized copies for 31 days
    minimumCacheTTL: 2678400,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
