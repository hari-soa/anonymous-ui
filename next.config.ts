import type { NextConfig } from "next";

const API_URL = (process.env.API_URL || "http://localhost:4000").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  rewrites: async () => [{ source: "/api/:path*", destination: `${API_URL}/:path*` }],
};

export default nextConfig;
