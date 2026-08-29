import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Nécessaire uniquement pour les images hébergées hors de /public
    remotePatterns: [
      { protocol: "https", hostname: "*" },
    ],
  },
};

export default nextConfig;