import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // ── Retired locale: Indonesian → English ────────────────────────
      // /id/** keeps its indexed signal via a permanent 301 instead of a 404.
      // The /id route tree is removed from the build; these rules must come
      // FIRST so no /id chain (e.g. /id/tool/x → /id/tools/x) fires ahead.
      { source: "/id", destination: "/en", statusCode: 301 },
      { source: "/id/tool/:slug*", destination: "/en/tools/:slug*", statusCode: 301 },
      { source: "/id/tools/hijri-date", destination: "/en/tools/hijri-converter", statusCode: 301 },
      { source: "/id/tools/islamic-finance", destination: "/en/category/islamic", statusCode: 301 },
      { source: "/id/tools/investment-calcul", destination: "/en/tools/compound-interest", statusCode: 301 },
      { source: "/id/tools/timer", destination: "/en/tools/stopwatch", statusCode: 301 },
      { source: "/id/tools", destination: "/en/tools", statusCode: 301 },
      // Indonesian-only blog posts: the /en/blog/<same-slug> page does not exist,
      // so send each to its closest English article instead of landing on a 404.
      { source: "/id/blog/apa-itu-adwatak", destination: "/en/about", statusCode: 301 },
      { source: "/id/blog/cara-menghitung-bmi-dan-berat-badan-ideal-2026", destination: "/en/blog/bmi-calculator-guide-2026", statusCode: 301 },
      { source: "/id/blog/cara-menghitung-kpr-panduan-lengkap-2026", destination: "/en/tools/mortgage-calculator", statusCode: 301 },
      { source: "/id/blog/cara-menghitung-zakat-fitrah-dan-zakat-mal-dengan-benar", destination: "/en/tools/zakat-calculator", statusCode: 301 },
      { source: "/id/blog/cara-mengompres-pdf-tanpa-kehilangan-kualitas", destination: "/en/tools/pdf-compressor", statusCode: 301 },
      { source: "/id/blog/panduan-fidyah-kaffarah-2026", destination: "/en/blog/fidyah-kaffarah-complete-guide-2026", statusCode: 301 },
      { source: "/id/blog/panduan-lengkap-pembagian-waris-menurut-islam-faraid", destination: "/en/tools/inheritance-calculator", statusCode: 301 },
      { source: "/id/blog/panduan-tasbih-2026", destination: "/en/blog/tasbeeh-guide-2026", statusCode: 301 },
      { source: "/id/blog/tasbih-digital-panduan-2026", destination: "/en/blog/digital-tasbeeh-guide-2026", statusCode: 301 },
      // Everything else under /id maps 1:1 onto its English twin.
      { source: "/id/:path*", destination: "/en/:path*", statusCode: 301 },

      // ── Retired locales: Turkish + French → English ─────────────────
      // Same contract as /id: permanent 301, one hop, no 404. The /tr and
      // /fr route trees are removed from the build.
      { source: "/tr", destination: "/en", statusCode: 301 },
      { source: "/fr", destination: "/en", statusCode: 301 },
      { source: "/tr/tool/:slug*", destination: "/en/tools/:slug*", statusCode: 301 },
      { source: "/fr/tool/:slug*", destination: "/en/tools/:slug*", statusCode: 301 },
      { source: "/tr/tools/hijri-date", destination: "/en/tools/hijri-converter", statusCode: 301 },
      { source: "/fr/tools/hijri-date", destination: "/en/tools/hijri-converter", statusCode: 301 },
      { source: "/tr/tools/islamic-finance", destination: "/en/category/islamic", statusCode: 301 },
      { source: "/fr/tools/islamic-finance", destination: "/en/category/islamic", statusCode: 301 },
      { source: "/tr/tools/investment-calcul", destination: "/en/tools/compound-interest", statusCode: 301 },
      { source: "/fr/tools/investment-calcul", destination: "/en/tools/compound-interest", statusCode: 301 },
      { source: "/tr/tools/timer", destination: "/en/tools/stopwatch", statusCode: 301 },
      { source: "/fr/tools/timer", destination: "/en/tools/stopwatch", statusCode: 301 },
      { source: "/tr/tools", destination: "/en/tools", statusCode: 301 },
      { source: "/fr/tools", destination: "/en/tools", statusCode: 301 },
      // Turkish-only blog posts (no /en/blog/<same-slug> page exists).
      { source: "/tr/blog/adwatak-nedir-2026", destination: "/en/about", statusCode: 301 },
      { source: "/tr/blog/dijital-tesbih-rehberi-2026", destination: "/en/blog/digital-tasbeeh-guide-2026", statusCode: 301 },
      { source: "/tr/blog/islami-miras-hesaplama-rehberi-feraiz", destination: "/en/tools/inheritance-calculator", statusCode: 301 },
      { source: "/tr/blog/kdv-hesaplama-2026-turkiye-guncel-oranlar", destination: "/en/tools/vat-calculator", statusCode: 301 },
      { source: "/tr/blog/konut-kredisi-hesaplama-rehberi-2026", destination: "/en/tools/mortgage-calculator", statusCode: 301 },
      { source: "/tr/blog/namaz-vakitleri-hesaplama-2026-diyanet", destination: "/en/blog/how-prayer-times-are-calculated-math-explained", statusCode: 301 },
      { source: "/tr/blog/qr-kod-olusturucu-nasil-kullanilir-2026", destination: "/en/blog/qr-code-business-use-cases-2026", statusCode: 301 },
      { source: "/tr/blog/tesbih-rehberi-2026", destination: "/en/blog/tasbeeh-guide-2026", statusCode: 301 },
      { source: "/tr/blog/umre-maliyet-rehberi-2026", destination: "/en/tools/umrah-calculator", statusCode: 301 },
      { source: "/tr/blog/zekat-hesaplama-rehberi-2026-altin-para-hisseler", destination: "/en/tools/zakat-calculator", statusCode: 301 },
      // French-only blog post (no /en/blog/<same-slug> page exists).
      { source: "/fr/blog/guide-tasbih-2026", destination: "/en/blog/tasbeeh-guide-2026", statusCode: 301 },
      // Everything else under /tr and /fr maps 1:1 onto its English twin.
      { source: "/tr/:path*", destination: "/en/:path*", statusCode: 301 },
      { source: "/fr/:path*", destination: "/en/:path*", statusCode: 301 },

      // ── Thin blog guides merged into their tool page (Dec 2026 SEO cleanup) ──
      { source: "/blog/barcode-qr-guide-business", destination: "/tools/barcode-generator", statusCode: 301 },
      { source: "/blog/bmi-calculator-complete-guide", destination: "/tools/bmi-calculator", statusCode: 301 },
      { source: "/blog/gold-calculator-price-guide-2026", destination: "/tools/gold-calculator", statusCode: 301 },
      { source: "/blog/how-to-calculate-mortgage", destination: "/tools/mortgage-calculator", statusCode: 301 },
      { source: "/blog/image-to-pdf-guide", destination: "/tools/image-to-pdf", statusCode: 301 },
      { source: "/blog/inheritance-guide-2026", destination: "/tools/inheritance-calculator", statusCode: 301 },
      { source: "/blog/saudi-salary-calculator-guide-2026", destination: "/tools/saudi-salary-calculator", statusCode: 301 },
      { source: "/blog/simple-vs-compound-interest", destination: "/tools/compound-interest", statusCode: 301 },
      { source: "/blog/vat-calculator-guide-2026", destination: "/tools/vat-calculator", statusCode: 301 },
      { source: "/blog/vat-calculator-saudi-guide-2026", destination: "/tools/vat-calculator", statusCode: 301 },
      { source: "/blog/zakat-money-calculator-2026", destination: "/tools/zakat-calculator", statusCode: 301 },
      { source: "/en/blog/how-to-calculate-mortgage", destination: "/en/tools/mortgage-calculator", statusCode: 301 },
      { source: "/en/blog/how-to-calculate-zakat", destination: "/en/tools/zakat-calculator", statusCode: 301 },
      { source: "/en/blog/saudi-salary-calculator-guide-2026", destination: "/en/tools/saudi-salary-calculator", statusCode: 301 },
      { source: "/en/blog/simple-vs-compound-interest", destination: "/en/tools/compound-interest", statusCode: 301 },
      { source: "/en/blog/umrah-cost-guide-2026", destination: "/en/tools/umrah-calculator", statusCode: 301 },
      { source: "/en/blog/vat-calculator-guide-2026", destination: "/en/tools/vat-calculator", statusCode: 301 },
      { source: "/blog/compress-pdf-online-free-guide-2026", destination: "/tools/pdf-compressor", statusCode: 301 },
      { source: "/blog/pdf-to-word-converter-free-guide-2026", destination: "/tools/pdf-to-word", statusCode: 301 },
      { source: "/blog/best-free-online-image-compressor-2026", destination: "/tools/image-compressor", statusCode: 301 },
      { source: "/blog/remove-image-background-online-free-guide", destination: "/tools/background-remover", statusCode: 301 },
      { source: "/blog/ats-resume-checker-guide-2026", destination: "/tools/ats-resume-checker", statusCode: 301 },
      { source: "/blog/uae-salary-calculator-guide-2026", destination: "/tools/uae-salary-calculator", statusCode: 301 },
      { source: "/blog/pregnancy-due-date-calculator-guide-2026", destination: "/tools/pregnancy-calculator", statusCode: 301 },
      { source: "/blog/umrah-cost-guide-2026", destination: "/tools/umrah-calculator", statusCode: 301 },
      { source: "/blog/calorie-calculator-guide-2026", destination: "/tools/calorie-calculator", statusCode: 301 },
      { source: "/blog/prayer-times-guide-2026", destination: "/tools/prayer-times", statusCode: 301 },
      { source: "/blog/salary-calculator-guide-2026", destination: "/tools/salary-calculator", statusCode: 301 },
      { source: "/en/blog/ats-resume-checker-guide-2026", destination: "/en/tools/ats-resume-checker", statusCode: 301 },
      { source: "/en/blog/uae-salary-calculator-guide-2026", destination: "/en/tools/uae-salary-calculator", statusCode: 301 },
      { source: "/en/blog/youtube-thumbnail-downloader-guide", destination: "/en/tools/youtube-thumbnail-downloader", statusCode: 301 },
      { source: "/en/blog/pdf-to-jpg-guide-2026", destination: "/en/tools/pdf-to-jpg", statusCode: 301 },
      { source: "/en/blog/word-to-pdf-guide-2026", destination: "/en/tools/word-to-pdf", statusCode: 301 },
      { source: "/en/blog/calorie-calculator-guide-2026", destination: "/en/tools/calorie-calculator", statusCode: 301 },
      { source: "/en/blog/gold-calculator-price-guide-2026", destination: "/en/tools/gold-calculator", statusCode: 301 },
      { source: "/en/blog/image-to-pdf-guide", destination: "/en/tools/image-to-pdf", statusCode: 301 },
      { source: "/en/blog/emi-calculator-guide-2026", destination: "/en/tools/installment-calculator", statusCode: 301 },
      { source: "/en/blog/best-free-online-image-compressor-2026", destination: "/en/tools/image-compressor", statusCode: 301 },
      { source: "/en/blog/how-to-create-strong-passwords-guide-2026", destination: "/en/tools/password-generator", statusCode: 301 },
      { source: "/en/blog/islamic-inheritance-distribution-guide", destination: "/en/tools/inheritance-calculator", statusCode: 301 },
      { source: "/blog/gold-price-today-egypt-2026", destination: "/gold-price/egypt", statusCode: 301 },

      // ── Singular /tool/* → plural /tools/* (catch SEO 404s from external links) ──
      { source: "/tool/:slug*", destination: "/tools/:slug*", permanent: true },
      { source: "/en/tool/:slug*", destination: "/en/tools/:slug*", permanent: true },

      // ── Explicit /ar/* paths → root (Arabic is the default locale, no prefix) ──
      { source: "/ar", destination: "/", permanent: true },
      { source: "/ar/", destination: "/", permanent: true },
      // No /ar/tools override: the general /ar/:path* rule below carries it to /tools.
      {
        source: "/ar/:path*",
        destination: "/:path*",
        permanent: true,
      },

      // ── Old renamed tools → new URLs (SEO 404 fixes) ──
      { source: "/tools/hijri-date", destination: "/tools/hijri-converter", permanent: true },
      { source: "/en/tools/hijri-date", destination: "/en/tools/hijri-converter", permanent: true },

      // The old live gold/currency tool is merged into the daily gold hub.
      // Keep the URL equity with a single permanent hop; no 404.
      { source: "/tools/gold-and-currency-prices", destination: "/gold-price", statusCode: 301 },

      { source: "/tools/islamic-finance", destination: "/category/islamic", permanent: true },
      { source: "/en/tools/islamic-finance", destination: "/en/category/islamic", permanent: true },

      { source: "/tools/investment-calcul", destination: "/tools/compound-interest", permanent: true },
      { source: "/en/tools/investment-calcul", destination: "/en/tools/compound-interest", permanent: true },

      { source: "/tools/timer", destination: "/", permanent: true },
      { source: "/en/tools/timer", destination: "/en", permanent: true },

      // EMI is merged into the installment calculator: same fixed-payment math,
      // one canonical page instead of two competing loan calculators.
      { source: "/tools/emi-calculator", destination: "/tools/installment-calculator", statusCode: 301 },
      { source: "/en/tools/emi-calculator", destination: "/en/tools/installment-calculator", statusCode: 301 },

      // /tools and /en/tools are real hub pages now — no redirects here.

      // ── GSC 404 cleanup (2026-12-03): crawled URLs that no longer exist ──
      { source: "/tools/image", destination: "/tools/image-compressor", permanent: true },
      { source: "/en/tools/image", destination: "/en/tools/image-compressor", permanent: true },
      { source: "/en/tools/seo", destination: "/en/tools/seo-content-generator", permanent: true },
      // EN post never existed; the Arabic article is the only live version.
      { source: "/en/blog/password-security-guide-2026", destination: "/blog/password-security-guide-2026", permanent: true },

      // ── Blog slug redirects: AR slugs that differ from EN slugs ──
      // REMOVED 2026-08-04: these slugs exist as REAL Arabic posts in blog.ts,
      // so the redirects hijacked valid AR URLs (sitemap URL → 308 = Redirect error in GSC).
      // EN-only old-slug redirects below (lines with /en/blog/ prefix) remain valid.

      // ── Blog slug redirects: EN slugs that differ from AR slugs or missing entirely ──
      { source: "/en/blog/zakat-gold-jewelry-guide-2026", destination: "/en/blog/calculate-zakat-on-gold-2026-complete-guide", permanent: true },
      { source: "/en/blog/bmi-calculator-complete-guide", destination: "/en/blog/bmi-calculator-guide-2026", permanent: true },
      { source: "/blog/islamic-inheritance-distribution-guide", destination: "/en/tools/inheritance-calculator", permanent: true },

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
        // OG images must never enter Google's index; social scrapers ignore
        // this header, so previews keep working.
        source: "/og/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/en/og/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://ssl.google-analytics.com https://avads.live https://*.avads.live https://advergic.com https://*.advergic.com https://securepubads.g.doubleclick.net https://*.doubleclick.net https://*.googlesyndication.com https://*.googletagservices.com https://*.googleadservices.com https://*.adtrafficquality.google https://cdn.jsdelivr.net https://static.cloudflareinsights.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: blob: https:",
              "font-src 'self' https://fonts.gstatic.com",
              "connect-src 'self' https://openrouter.ai https://www.google-analytics.com https://avads.live https://*.avads.live https://advergic.com https://*.advergic.com https://securepubads.g.doubleclick.net https://*.doubleclick.net https://*.googlesyndication.com https://*.googletagservices.com https://*.googleadservices.com https://*.adtrafficquality.google https://*.adnxs.com https://*.adnxs-simple.com https://*.smilewanted.com https://*.sparteo.com https://*.pixfuture.com https://*.criteo.com https://*.id5-sync.com https://*.linkedin.com https://*.fouanalytics.com https://api.frankfurter.dev https://*.prebid.org https://cloudflareinsights.com https://*.cloudflareinsights.com",
              "frame-src 'self' https:",
              "child-src 'self' https:",
              "frame-ancestors *",
              "media-src 'self' blob:",
              "worker-src 'self' blob: https://avads.live https://*.avads.live",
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
