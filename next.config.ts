import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";
import { posthogRewrites } from "./lib/posthog";
import { SENTRY_ORG, SENTRY_PROJECT, SENTRY_TUNNEL_ROUTE } from "./lib/sentry";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Every signed-in screen renders only after AuthGate knows the session in the browser, so the
    // server shell never holds them and implicit validation flags each one. Validate only segments
    // that opt in with `export const instant = true`.
    instantInsights: { validationLevel: "manual-warning" },
  },
  env: {
    NEXT_PUBLIC_APP_ENVIRONMENT:
      process.env.NEXT_PUBLIC_APP_ENVIRONMENT || process.env.VERCEL_ENV || "development",
  },
  // PostHog's API paths end in a slash; a redirect would drop the request body.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return posthogRewrites;
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const release = process.env.VERCEL_GIT_COMMIT_SHA;
const uploadSourceMaps = Boolean(release && process.env.SENTRY_AUTH_TOKEN);

export default withSentryConfig(nextConfig, {
  org: SENTRY_ORG,
  project: SENTRY_PROJECT,
  silent: !process.env.CI,
  telemetry: false,
  sourcemaps: { disable: !uploadSourceMaps, deleteSourcemapsAfterUpload: true },
  release: {
    name: release,
    create: uploadSourceMaps,
    setCommits: release && uploadSourceMaps ? { repo: "big-minds-tiny-hands/todo", commit: release } : false,
  },
  tunnelRoute: SENTRY_TUNNEL_ROUTE,
});
