import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // ── Retired locale (phase 1): Indonesian → English ──────────────
      // /id/** keeps its indexed signal via a permanent 301 instead of a 404.
      // The src/app/id tree stays in place as a rollback safety net; these
      // rules must come FIRST so no /id chain (e.g. /id/tool/x → /id/tools/x)
      // fires ahead of them.
      { source: "/id", destination: "/en", statusCode: 301 },
      { source: "/id/tool/:slug*", destination: "/en/tools/:slug*", statusCode: 301 },
      { source: "/id/tools/hijri-date", destination: "/en/tools/hijri-converter", statusCode: 301 },
      { source: "/id/tools/islamic-finance", destination: "/en/category/islamic", statusCode: 301 },
      { source: "/id/tools/investment-calcul", destination: "/en/tools/compound-interest", statusCode: 301 },
      { source: "/id/tools/timer", destination: "/en", statusCode: 301 },
      { source: "/id/tools", destination: "/en", statusCode: 301 },
      // Indonesian-only blog posts: the /en/blog/<same-slug> page does not exist,
      // so send each to its closest English article instead of landing on a 404.
      { source: "/id/blog/apa-itu-adwatak", destination: "/en/about", statusCode: 301 },
      { source: "/id/blog/cara-menghitung-bmi-dan-berat-badan-ideal-2026", destination: "/en/blog/bmi-calculator-guide-2026", statusCode: 301 },
      { source: "/id/blog/cara-menghitung-kpr-panduan-lengkap-2026", destination: "/en/blog/how-to-calculate-mortgage", statusCode: 301 },
      { source: "/id/blog/cara-menghitung-zakat-fitrah-dan-zakat-mal-dengan-benar", destination: "/en/blog/how-to-calculate-zakat", statusCode: 301 },
      { source: "/id/blog/cara-mengompres-pdf-tanpa-kehilangan-kualitas", destination: "/en/blog/compress-pdf-online-free-guide-2026", statusCode: 301 },
      { source: "/id/blog/panduan-fidyah-kaffarah-2026", destination: "/en/blog/fidyah-kaffarah-complete-guide-2026", statusCode: 301 },
      { source: "/id/blog/panduan-lengkap-pembagian-waris-menurut-islam-faraid", destination: "/en/blog/islamic-inheritance-distribution-guide", statusCode: 301 },
      { source: "/id/blog/panduan-tasbih-2026", destination: "/en/blog/tasbeeh-guide-2026", statusCode: 301 },
      { source: "/id/blog/tasbih-digital-panduan-2026", destination: "/en/blog/digital-tasbeeh-guide-2026", statusCode: 301 },
      // Everything else under /id maps 1:1 onto its English twin.
      { source: "/id/:path*", destination: "/en/:path*", statusCode: 301 },

      // ── Singular /tool/* → plural /tools/* (catch SEO 404s from external links) ──
      { source: "/tool/:slug*", destination: "/tools/:slug*", permanent: true },
      { source: "/en/tool/:slug*", destination: "/en/tools/:slug*", permanent: true },
      { source: "/tr/tool/:slug*", destination: "/tr/tools/:slug*", permanent: true },
      { source: "/fr/tool/:slug*", destination: "/fr/tools/:slug*", permanent: true },

      // ── Explicit /ar/* paths → root (Arabic is the default locale, no prefix) ──
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/", destination: "/", permanent: true },
      { source: "/ar/tools", destination: "/", permanent: true },
      {
        source: "/ar/:path*",
        destination: "/:path*",
        permanent: true,
      },

      // ── Old renamed tools → new URLs (SEO 404 fixes) ──
      { source: "/tools/hijri-date", destination: "/tools/hijri-converter", permanent: true },
      { source: "/en/tools/hijri-date", destination: "/en/tools/hijri-converter", permanent: true },
      { source: "/tr/tools/hijri-date", destination: "/tr/tools/hijri-converter", permanent: true },
      { source: "/fr/tools/hijri-date", destination: "/fr/tools/hijri-converter", permanent: true },

      { source: "/tools/islamic-finance", destination: "/category/islamic", permanent: true },
      { source: "/en/tools/islamic-finance", destination: "/en/category/islamic", permanent: true },
      { source: "/tr/tools/islamic-finance", destination: "/tr/category/islamic", permanent: true },
      { source: "/fr/tools/islamic-finance", destination: "/fr/category/islamic", permanent: true },

      { source: "/tools/investment-calcul", destination: "/tools/compound-interest", permanent: true },
      { source: "/en/tools/investment-calcul", destination: "/en/tools/compound-interest", permanent: true },
      { source: "/tr/tools/investment-calcul", destination: "/tr/tools/compound-interest", permanent: true },
      { source: "/fr/tools/investment-calcul", destination: "/fr/tools/compound-interest", permanent: true },

      { source: "/tools/timer", destination: "/", permanent: true },
      { source: "/en/tools/timer", destination: "/en", permanent: true },
      { source: "/tr/tools/timer", destination: "/tr", permanent: true },
      { source: "/fr/tools/timer", destination: "/fr", permanent: true },

      // ── Missing /tools index pages → locale home (homepage lists all tools) ──
      { source: "/tools", destination: "/", permanent: true },
      { source: "/en/tools", destination: "/en", permanent: true },
      { source: "/tr/tools", destination: "/tr", permanent: true },
      { source: "/fr/tools", destination: "/fr", permanent: true },

      // ── Blog slug redirects: AR slugs that differ from EN slugs ──
      // REMOVED 2026-08-04: these slugs exist as REAL Arabic posts in blog.ts,
      // so the redirects hijacked valid AR URLs (sitemap URL → 308 = Redirect error in GSC).
      // EN-only old-slug redirects below (lines with /en/blog/ prefix) remain valid.

      // ── Blog slug redirects: EN slugs that differ from AR slugs or missing entirely ──
      { source: "/en/blog/zakat-gold-jewelry-guide-2026", destination: "/en/blog/calculate-zakat-on-gold-2026-complete-guide", permanent: true },
      { source: "/en/blog/bmi-calculator-complete-guide", destination: "/en/blog/bmi-calculator-guide-2026", permanent: true },
      { source: "/blog/islamic-inheritance-distribution-guide", destination: "/en/blog/islamic-inheritance-distribution-guide", permanent: true },

      // ── Blog: redirect locale-less /blog/* → /en/blog/* ──
      // REMOVED: breaks Arabic (ar) route group at /blog/* — 2026-07-06
      // Only add per-slug redirects for EN-only posts indexed by Google
      { source: "/blog/boost-productivity-free-online-tools-2026", destination: "/en/blog/boost-productivity-free-online-tools-2026", permanent: true },
      // REMOVED 2026-09-16: smart-money-moves-2026-personal-finance-guide now exists
      // as a REAL Arabic post in blog.ts → this redirect hijacked the valid AR URL
      // and served 308 instead of 200 (Redirect error in GSC). EN version is still
      // reachable directly at /en/blog/smart-money-moves-2026-personal-finance-guide.
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://ssl.google-analytics.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: blob: https:",
              "font-src 'self' https://fonts.gstatic.com",
              "connect-src 'self' https://openrouter.ai https://www.google-analytics.com",
              "frame-ancestors *",
              "media-src 'self' blob:",
              "worker-src 'self' blob:",
            ].join("; "),
          },
        ],
      },
      {
        source: "/tools/qr-reader",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/en/tools/qr-reader",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(self), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
