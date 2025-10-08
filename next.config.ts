import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "example.com" }],
  },
  compiler: {
    styledComponents: true,
  },
  // Permet d’utiliser les alias TypeScript comme "@/..."
  webpack(config) {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "@": path.resolve(__dirname, "src"),
    };
    return config;
  },

  // Pour proxy l’API backend pendant le dev
  async rewrites() {
    return process.env.NODE_ENV === "development"
      ? [
          {
            source: "/api/:path*",
            destination: "http://localhost:4000/:path*", // futur backend Node.js
          },
        ]
      : [];
  },
};

export default nextConfig;
