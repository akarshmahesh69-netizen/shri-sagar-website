import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Lets phones on the same Wi-Fi load the dev server (dev only).
  allowedDevOrigins: ["192.168.31.199"],
  cacheComponents: true,
  // Photos are re-encoded by the image CDN. The default (75) visibly smooths fine detail such as
  // wall texture and food grain; 85 keeps them close to the original files.
  // minimumCacheTTL: resized photos stay cached for 30 days (they change only on a redeploy).
  images: { qualities: [85], minimumCacheTTL: 2592000 },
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
