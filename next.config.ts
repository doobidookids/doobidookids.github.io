import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? "/doobidoo" : "",
  assetPrefix: isGitHubPages ? "/doobidoo/" : "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
