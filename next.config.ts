import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the framework's generated helper files out of the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
