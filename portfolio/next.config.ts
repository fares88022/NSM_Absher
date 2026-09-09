import type { NextConfig } from "next";

/**
 * Two deploy shapes are supported from one config.
 *
 * Default (Vercel, Netlify, a Node host): a normal Next.js build.
 *
 * STATIC_EXPORT=true: emits a plain `out/` directory of HTML/CSS/JS with no
 * server, which is what GitHub Pages serves. A project page is served from
 * https://<user>.github.io/<repo>, so the app needs to know that prefix —
 * BASE_PATH carries it (e.g. "/faris-portfolio").
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" as const } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // The export target has no image optimisation server.
    ...(isStaticExport ? { unoptimized: true } : {}),
  },
  // Directory listings aren't available on Pages, so emit real index.html files.
  ...(isStaticExport ? { trailingSlash: true } : {}),
};

export default nextConfig;
