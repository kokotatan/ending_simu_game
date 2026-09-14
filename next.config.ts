import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers Static Assets で配信するため静的書き出し
  output: "export",
};

export default nextConfig;
