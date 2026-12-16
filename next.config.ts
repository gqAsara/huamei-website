import type { NextConfig } from "next";
import cataloguePaths from "./src/lib/catalogue-paths.json";

const nextConfig: NextConfig = {
  devIndicators: false,
  trailingSlash: false,

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/pn9bcq7e/**" },
    ],
  },

  async redirects() {
    return [
      // Enforce no trailing slash on every URL.
      { source: "/:path+/", destination: "/:path+", permanent: true },
      // Older film links and cached players should follow the current release.
      { source: "/video/huamei-v5/:file", destination: "/video/huamei-v6/:file", permanent: false },
      { source: "/video/huamei-film-en.mp4", destination: "/video/huamei-v6/film-en.mp4", permanent: false },
      { source: "/video/huamei-film-cover.jpg", destination: "/video/huamei-v6/cover.jpg", permanent: false },
      { source: "/video/huamei-film-en.vtt", destination: "/video/huamei-v6/film-en.vtt", permanent: false },
      { source: "/video/huamei-film-zh.vtt", destination: "/video/huamei-v6/film-zh.vtt", permanent: false },
      // Historical article aliases. Keep each reference's own gallery and query string.
      { source: "/volumes/deepure", destination: "/volumes/heritage-tea", permanent: true },
      { source: "/volumes/hetao-wang", destination: "/volumes/hetaowang", permanent: true },
      { source: "/volumes/t2-true-brews", destination: "/volumes/t2-tea", permanent: true },
      { source: "/volumes/wuliangye", destination: "/volumes/wuliangye-68", permanent: true },
      { source: "/volumes/zhonghua", destination: "/volumes/zhonghua-dragon", permanent: true },
      // /margin → /blogs (URL renamed 2026-05-04). Permanent (301) so any
      // crawlers that picked up the original /margin URLs migrate cleanly.
      { source: "/margin", destination: "/blogs", permanent: true },
      { source: "/margin/:slug*", destination: "/blogs/:slug*", permanent: true },
    ];
  },

  // Keep each design and drawing independently shareable.
  // Studio uses its existing host-based rewrite and the remaining routes stay in Next.
  async rewrites() {
    const entryPoints = [
      ...cataloguePaths.map(source => ({
        source,
        destination: '/catalogue/pages/' + source.slice(1).replace('/', '-') + '.html',
      })),
      { source: "/", destination: "/catalogue/index.html" },
      { source: "/industry", destination: "/catalogue/industries.html" },
      { source: "/craft", destination: "/catalogue/packaging.html" },
      { source: "/volumes", destination: "/catalogue/library.html" },
    ];
    return {
      beforeFiles: entryPoints.map((entry) => ({
        ...entry,
        missing: [{ type: "host" as const, value: "studio\\.huamei\\.io" }],
      })),
      afterFiles: [],
      fallback: [],
    };
  },

  async headers() {
    // Permissive starter CSP. Allows what the site actually loads:
    //  - GA4 (gtag) script + analytics endpoint
    //  - Sanity image CDN, API, WebSocket (for Studio realtime)
    //  - Resend (form action posts to /api/commission, internal — not in
    //    form-action; Resend is server-to-server)
    //  - Inline scripts/styles (Next.js + Sanity Studio both need them)
    //  - tawk.to widget, loaded only after a visitor clicks live chat
    // 'unsafe-eval' is required by Sanity Studio for its dynamic schema
    // loading. Tighten over time via a stricter CSP scoped to non-studio
    // routes if needed.
    const csp = [
      "default-src 'self' https:",
      "media-src 'self' blob: https:",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://*.sanity.io https://va.vercel-scripts.com https://*.tawk.to https://cdn.jsdelivr.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.tawk.to https://cdn.jsdelivr.net",
      "img-src 'self' data: blob: https://cdn.sanity.io https://www.googletagmanager.com https://www.google-analytics.com https:",
      "font-src 'self' data: https://fonts.gstatic.com https://*.tawk.to",
      "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://*.sanity.io wss://*.sanity.io https://api.resend.com https://*.vercel-insights.com https://*.tawk.to wss://*.tawk.to",
      "frame-src 'self' https://*.sanity.io https://*.tawk.to",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://*.tawk.to",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
