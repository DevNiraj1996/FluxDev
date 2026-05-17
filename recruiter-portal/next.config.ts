import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "");
const isStaticExport = process.env.NEXT_EXPORT === "true";

const nextConfig: NextConfig = {
  experimental: {
    externalDir: true,
  },
  ...(basePath ? { basePath } : {}),
  ...(isStaticExport
    ? {
        output: "export",
        trailingSlash: true,
        images: {
          unoptimized: true,
        },
      }
    : {}),
  transpilePackages: ["shared-ui-lib"],
};

export default nextConfig;
