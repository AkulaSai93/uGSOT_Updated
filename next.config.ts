import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // 75 is Next's default; 90 for the few hero images that need to stay crisp
    qualities: [75, 90],
    // WebP only: AVIF is a fifth smaller but far slower to encode, and the
    // first visit to a page with many pictures (the mentors' wall, the
    // events gallery) queued enough AVIF encodes to time out, showing as
    // broken images
    formats: ["image/webp"],
    // a converted picture is kept a week before it is checked again
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
  experimental: {
    // a conversion waiting behind others gets 20s, not 7s, before it fails
    imgOptTimeoutInSeconds: 20,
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
