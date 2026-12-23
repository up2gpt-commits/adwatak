import type { Metadata } from "next";
import "./globals.css";
import { Cairo } from "next/font/google";
import StructuredData, { orgSchema, websiteSchema } from "./components/StructuredData";
import DynamicHtmlLang from "./components/DynamicHtmlLang";
import FormA11y from "./components/FormA11y";

const arabic = Cairo({
  subsets: ["arabic"],
  variable: "--font-arabic",
});

const baseUrl = "https://adwatak.cloud";

// /id, /tr and /fr are retired and 301 to /en — only ar + en remain valid locales.
const VALID_LOCALES = new Set(["ar", "en"]);

/**
 * Resolve the current locale from proxy.ts's x-locale header.
 *
 * Priority:
 *  1️⃣ x-locale header (set by proxy.ts on every request — works even for crawlers)
 *  2️⃣ lang cookie (set by proxy.ts for human visitors)
 *  3️⃣ "ar" (safe default)
 */
function resolveLocale(
  xLocale: string | undefined,
  cookieValue: string | undefined,
): string {
  if (xLocale && VALID_LOCALES.has(xLocale)) return xLocale;
  if (cookieValue && VALID_LOCALES.has(cookieValue)) return cookieValue;
  return "ar";
}

// Root metadata — only applies to pages that don't override it.
// NOTE: intentionally a plain-string title with NO `template`. Each active locale layout
// (ar/en) owns its own `template`, so the brand suffix is applied exactly
// once. Adding a template here leaked the Arabic "— أدواتك" suffix onto every
// non-Arabic locale AND double-suffixed Arabic pages.
export const metadata: Metadata = {
  title: "أدواتك — حاسبات مالية ومحولات وأدوات مجانية بدون تسجيل",
  description: "أدوات مجانية أونلاين بالعربية: حاسبات مالية وزكاة وميراث، محولات PDF وصور ونصوص، وأدوات إسلامية — 95 أداة بدون تسجيل.",
  metadataBase: new URL(baseUrl),
  alternates: {
    canonical: baseUrl,
    languages: {
      "ar": baseUrl,
      "en": `${baseUrl}/en`,
      "x-default": `${baseUrl}/en`,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "أدواتك",
    title: "أدواتك — حاسبات مالية ومحولات وأدوات مجانية بدون تسجيل",
    description: "أدواتك منصة الأدوات المجانية الأولى بالعربية. 95 أداة: حاسبات مالية، أدوات إسلامية، محولات، مولدات QR، أدوات PDF ونصوص وصور. كلها مجانية بدون تسجيل.",
    url: baseUrl,
    images: [
      {
        url: `${baseUrl}/og-ar.png`,
        width: 1200,
        height: 630,
        alt: "أدواتك — حاسبات ومحولات وأدوات مجانية بدون تسجيل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أدواتك — حاسبات مالية ومحولات وأدوات مجانية بدون تسجيل",
    description: "أدواتك منصة الأدوات المجانية الأولى بالعربية. 95 أداة: حاسبات مالية، أدوات إسلامية، محولات، مولدات QR، أدوات PDF ونصوص وصور. كلها مجانية بدون تسجيل.",
    images: [`${baseUrl}/og-ar.png`],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Static shell: the Arabic root is always ar/rtl. Visitors whose browser or
  // country prefers another language are redirected by proxy.ts to /en, /tr,
  // /fr or /id, which have their own static layouts. Reading headers() or
  // cookies() here forced every page to render per request, which cannot run
  // inside the Workers CPU budget — so the shell stays fully static and all
  // pages are prerendered at build time.
  const lang = "ar";
  const dir = "rtl";

  return (
    <html lang={lang} dir={dir} className={arabic.variable}>
      <head>
        {/* Google Search Console */}
        <meta name="google-site-verification" content="C-FZDgjuzgQ5tk9t5-xzMFWsYz9eAMW4rKRLvVvjkOk" />
        {/* Google AdSense account association */}
        <meta name="google-adsense-account" content="ca-pub-0124489588683535" />
        {/* Pinterest domain verification */}
        <meta name="p:domain_verify" content="c329ed234d03f28e407f0d2c57382361" />
        {/* Favicon */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        {/* PWA */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#0C5A46" />
        <meta name="msapplication-navbutton-color" content="#0C5A46" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        {/* Set the correct lang/dir before first paint for every locale route. */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var match = window.location.pathname.match(/^\\/(en|tr|id|fr)(\\/|$)/);
            var lang = match ? match[1] : 'ar';
            var dir = lang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = lang;
            document.documentElement.setAttribute('dir', dir);
          })();
        `}} />
        {/* Prevent flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var theme = localStorage.getItem('theme');
            if (theme === 'dark') {
              document.documentElement.setAttribute('data-theme', 'dark');
            }
          })();
        `}} />
        {/* Google Analytics */}
        <script defer src="https://www.googletagmanager.com/gtag/js?id=G-X3SRR9PMGN"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-X3SRR9PMGN');
        `}} />
        {/* Google AdSense (Auto ads) — publisher ca-pub-0124489588683535 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0124489588683535"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <DynamicHtmlLang />
        <FormA11y />
        <StructuredData data={orgSchema("https://adwatak.cloud", lang as "ar" | "en" | "tr" | "id" | "fr")} />
        <StructuredData data={websiteSchema(lang as "ar" | "en" | "tr" | "id" | "fr")} />
        {children}
      </body>
    </html>
  );
}
