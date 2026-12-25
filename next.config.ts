import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * STATIC_EXPORT=1 builds static files for the offline preview.
 * Normal builds (e.g. on Vercel) keep the API route, redirects and image optimisation.
 */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  // Only used by scripts/build-preview.sh to make the preview work from any folder.
  ...(process.env.PREVIEW_ASSET_PREFIX ? { assetPrefix: process.env.PREVIEW_ASSET_PREFIX } : {}),
  images: {
    unoptimized: isExport,
  },
  ...(isExport
    ? {}
    : {
        async redirects() {
          return [{ source: "/contact", destination: "/contact-us", permanent: true }];
        },
      }),
});

export default nextConfig;
