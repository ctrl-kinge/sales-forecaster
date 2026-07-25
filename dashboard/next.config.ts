import path from "node:path";
import type { NextConfig } from "next";

// Two build targets from one config:
//   default        -> output "standalone" (the Docker/Node server)
//   BUILD_TARGET=static -> output "export" (pure static HTML for GitHub Pages)
// The dashboard is fully prerendered, so the static export loses nothing.
const isStatic = process.env.BUILD_TARGET === "static";

const nextConfig: NextConfig = {
  output: isStatic ? "export" : "standalone",
  // Pages serves a project site under /<repo>, so assets must be prefixed.
  // Only when exporting — local dev and Docker stay at the root.
  ...(isStatic
    ? {
        basePath: "/sales-forecaster",
        images: { unoptimized: true },
        trailingSlash: true,
      }
    : {}),
  // Pin the standalone tracing root so server.js lands at
  // .next/standalone/server.js (harmless in export mode).
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
