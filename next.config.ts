import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Only software is offered for now; 307 (not 308) so browsers don't cache it if these pages return.
  redirects() {
    return ["/software", "/branding", "/video", "/portfolio/video-editor-demo"].map((source) => ({
      source,
      destination: "/",
      permanent: false,
    }));
  },
};

export default nextConfig;
