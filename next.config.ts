import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Required list in Next 16 (default [75]). 85 is used for large figures.
    qualities: [75, 85],
  },
  experimental: {
    // 404 page for URLs that match no route (the root layout is under [lang]).
    globalNotFound: true,
  },
};

export default nextConfig;
