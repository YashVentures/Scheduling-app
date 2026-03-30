import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // googleapis is a large CJS package that Turbopack can't bundle cleanly.
  // Marking it external lets Node.js require() it directly at runtime.
  serverExternalPackages: ["googleapis"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io", // UploadThing CDN (profile image uploads)
      },
    ],
  },
};

export default nextConfig;
