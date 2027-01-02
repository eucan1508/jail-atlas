import type { NextConfig } from "next";

const productionLike =
  process.env.APP_ENV === "production" || process.env.VERCEL_ENV === "production";

// Google AdSense loads its script, ad frames, images, and measurement calls from these hosts.
const adHosts = [
  "https://pagead2.googlesyndication.com",
  "https://*.googlesyndication.com",
  "https://*.doubleclick.net",
  "https://*.googleadservices.com",
  "https://*.google.com",
  "https://*.gstatic.com",
  "https://*.adtrafficquality.google"
].join(" ");

// Google Tag Manager loads its container and tags, which send measurement calls to Google Analytics.
const analyticsHosts = [
  "https://www.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com"
].join(" ");

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${productionLike ? "" : " 'unsafe-eval'"} ${adHosts} ${analyticsHosts}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  `connect-src 'self' ${adHosts} ${analyticsHosts}`,
  `frame-src ${adHosts} https://www.googletagmanager.com`,
  "media-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests"
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Ad clicks open the advertiser in a new window, which "same-origin" would cut off.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "X-Frame-Options", value: "DENY" }
];

if (productionLike) {
  securityHeaders.push({
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload"
  });
}

// The states with coverage pages; kept in step with CoverageState by a unit test.
export const coverageStateSlugs = [
  "iowa",
  "minnesota",
  "texas",
  "arkansas",
  "oklahoma",
  "missouri",
  "kansas",
  "alabama",
  "florida",
  "georgia",
  "south-carolina",
  "ohio",
  "illinois",
  "north-carolina",
  "tennessee",
  "kentucky",
  "indiana",
  "louisiana",
  "wisconsin"
];
const coverageStates = coverageStateSlugs.join("|");

const nextConfig: NextConfig = {
  devIndicators: false,
  // ISR pages revalidate every 10 minutes; a stale copy may be served for at most 10 more minutes
  // (s-maxage=600, stale-while-revalidate=600) instead of Next's one-year default.
  expireTime: 1200,
  pageExtensions: [
    "tsx",
    "ts",
    "jsx",
    "js",
    ...(process.env.NODE_ENV === "development" ? ["dev.tsx", "prototype.tsx"] : [])
  ],
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: true,
  transpilePackages: [
    "@jail-atlas/database",
    "@jail-atlas/domain",
    "@jail-atlas/editorial",
    "@jail-atlas/test-fixtures",
    "@jail-atlas/ui"
  ],
  // A county's and a state's own address have no page of their own. They lead to the page that
  // answers them, so a shortened or guessed address never dead-ends.
  redirects() {
    return Promise.resolve([
      {
        source: `/:state(${coverageStates})/:county`,
        destination: "/:state/:county/custody/",
        permanent: true
      },
      { source: `/:state(${coverageStates})`, destination: "/coverage/:state/", permanent: true }
    ]);
  },
  headers() {
    return Promise.resolve([
      {
        source: "/:path*",
        headers: securityHeaders
      }
    ]);
  }
};

export default nextConfig;
