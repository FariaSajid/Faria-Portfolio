import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static Site Generation: the whole site is pre-built into plain
  // HTML/CSS/JS at build time. No server needed — deploys cleanly to
  // Vercel, Netlify, or even GitHub Pages.
  output: "export",
  images: {
    // Static export can't use Next's on-demand image optimization server,
    // so images are served as-is (still fast since they're static files).
    unoptimized: true,
  },
};

export default nextConfig;
