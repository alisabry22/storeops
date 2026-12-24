import type { NextConfig } from "next";

const securityHeaders = [
  // Force HTTPS for a year once deployed behind TLS
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  // The app talks only to itself (proxy + license routes) — lock everything else down
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "no-referrer" },
  // We use no camera/mic/geolocation — say so explicitly
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Keep browser QA isolated from an already-running development server.
  distDir: process.env.STOREOPS_TEST_BUILD_DIR || ".next",
  output: process.env.STOREOPS_STANDALONE === "true" ? "standalone" : undefined,
  // Keep Turbopack scoped to this repository when a parent directory also
  // contains a package-lock.json.
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    // Merged landing pages: the old URL answered the same search as the new one.
    return [
      { source: "/bulk-pricing", destination: "/app-store-connect-pricing", permanent: true },
      { source: "/play-console-pricing", destination: "/google-play-bulk-pricing", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
