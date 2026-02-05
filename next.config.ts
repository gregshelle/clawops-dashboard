import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/clawops-dashboard',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
