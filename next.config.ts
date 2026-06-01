import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Docker deployment and standalone builds
  output: "standalone",

  // Security: remove X-Powered-By header
  poweredByHeader: false,

  // React Compiler (stable in Next.js 16) - auto-memoizes components
  reactCompiler: true,

  // Turbopack configuration (stable, top-level in Next.js 16)
  turbopack: {
    // Enable filesystem caching for faster dev restarts
    // resolveAlias can be added here if needed for Node.js module fallbacks
  },

  // Image optimization remote patterns
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/a/**",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },
    ],
  },

  // Experimental: filesystem cache for faster Turbopack dev restarts
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;
