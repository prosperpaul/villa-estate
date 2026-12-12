import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF to browsers that support it (all modern phones), WebP to the rest.
    // AVIF photos are typically 30-50% smaller than WebP at the same quality.
    formats: ["image/avif", "image/webp"],
    // Keep each resized photo on Vercel's servers for 31 days. Without this, Vercel
    // throws its copy away after a few hours and the next visitor waits while the
    // photo is shrunk again (we measured ~3s instead of ~1s on mobile data).
    // Photos in /public don't change once uploaded, so a long cache is safe.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Allowed quality settings. Public photos use 60 (see components/Photo.tsx):
    // 30-40% smaller than the default 75 with no visible difference on a phone.
    qualities: [60, 75],
  },
};

export default nextConfig;
