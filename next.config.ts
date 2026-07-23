import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep file tracing rooted on this app (parent lockfiles confuse Next)
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
