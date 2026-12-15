import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Names this build, so FreshVersion can tell an open tab that a newer site went live.
    NEXT_PUBLIC_BUILD_ID: process.env.VERCEL_DEPLOYMENT_ID ?? process.env.VERCEL_GIT_COMMIT_SHA ?? "local",
  },
  experimental: {
    // Tailwind CSS is small: ship it inside the HTML so it doesn't block the first render.
    inlineCss: true,
  },
  images: {
    // Defaults plus 160, 192 and 320, so small phone screenshots aren't served at 384px.
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 256, 320, 384],
  },
  turbopack: {
    resolveAlias: {
      // Next's polyfills for Array.at, Object.hasOwn and similar. Every browser Next 16 supports
      // (Chrome 111+, Safari 16.4+, Firefox 111+) has them built in, so ship an empty module instead.
      "../build/polyfills/polyfill-module": "./src/utils/empty.ts",
    },
  },
  // Only software is offered for now; 307 (not 308) so browsers don't cache it if these pages return.
  // English has one address, the bare one: /en/... sends visitors there.
  redirects() {
    return [
      ...["/software", "/branding", "/video", "/portfolio/video-editor-demo"].map((source) => ({
        source,
        destination: "/",
        permanent: false,
      })),
      { source: "/en", destination: "/", permanent: false },
      { source: "/en/:path*", destination: "/:path*", permanent: false },
    ];
  },
  // Pages live under app/[lang]. English is served at the bare URLs without a redirect hop: the visitor
  // sees /portfolio while Next renders /en/portfolio. French and Arabic URLs (/fr, /ar/...) need no rewrite.
  rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        { source: "/portfolio", destination: "/en/portfolio" },
        { source: "/portfolio/:slug", destination: "/en/portfolio/:slug" },
      ],
    };
  },
};

export default nextConfig;
