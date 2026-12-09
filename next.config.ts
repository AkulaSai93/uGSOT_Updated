import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // Serve the files in /public as they are. The Vercel account's free
    // image-optimisation quota ran out and every resized image came back
    // 402 (OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED), so nothing showed.
    // The source files are pre-sized instead (at most 2000px, portraits
    // compressed), so they're light enough to send directly.
    unoptimized: true,
  },
  partialPrefetching: true,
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
