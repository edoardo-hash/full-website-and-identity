import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },
  // Listing photos come full size from the back office's CDN (PNGs of 5 MB and more). They go through Next's image
  // optimiser instead, resized and re-encoded as WebP/AVIF. See src/lib/img.ts for the widths asked for.
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [{ protocol: "https", hostname: "plstaticserviceaccount-lvs-wcp-euwe-g8bceahmfxd3gdaa.z01.azurefd.net", pathname: "/customappcontent/**" }],
    localPatterns: [{ pathname: "/api/draft-photo/**" }],
  },
};

export default nextConfig;
