import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import "./globals.css";
import { Cairo } from "next/font/google";
import StructuredData, { orgSchema, websiteSchema } from "./components/StructuredData";
import DynamicHtmlLang from "./components/DynamicHtmlLang";
import FormA11y from "./components/FormA11y";
import EzoicRouteHandler from "./components/EzoicRouteHandler";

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
// NOTE: intentionally a plain-string title with NO `template`. Each locale layout
// (ar/en/tr/id/fr) owns its own `template`, so the brand suffix is applied exactly
// once. Adding a template here leaked the Arabic "— أدواتك" suffix onto every
// non-Arabic locale AND double-suffixed Arabic pages.
export const metadata: Metadata = {
  title: "أدواتك — كل الأدوات اللي محتاجها بالعربي",
  description: "أدوات مجانية أونلاين بالعربية: حاسبات مالية وزكاة وميراث، تحويل هجري وميلادي، PDF، نصوص، صور، أدوات إسلامية وذكاء اصطناعي. أكثر من 80 أداة بدون تسجيل.",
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
    title: "أدواتك — 91 أداة مجانية بالعربي",
    description: "أدواتك منصة الأدوات المجانية الأولى بالعربية. أكثر من ٨٠ أداة: حاسبات مالية، أدوات إسلامية، محولات، مولدات QR، أدوات PDF ونصوص وصور. كلها مجانية بدون تسجيل.",
    url: baseUrl,
    images: [
      {
        url: `${baseUrl}/og-ar.png`,
        width: 1200,
        height: 630,
        alt: "أدواتك — 91 أداة مجانية بالعربي",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أدواتك — 91 أداة مجانية بالعربي",
    description: "أدواتك منصة الأدوات المجانية الأولى بالعربية. أكثر من ٨٠ أداة: حاسبات مالية، أدوات إسلامية، محولات، مولدات QR، أدوات PDF ونصوص وصور. كلها مجانية بدون تسجيل.",
    images: [`${baseUrl}/og-ar.png`],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Server-side lang detection:
  //   1. x-locale header (set by proxy.ts on every request — works for crawlers too)
  //   2. lang cookie (set by proxy.ts for human visitors)
  //   3. "ar" (safe default for Arabic-root domain)
  const headersList = await headers();
  const xLocale = headersList.get("x-locale") ?? undefined;
  const cookieStore = await cookies();
  const langCookie = cookieStore.get("lang")?.value;
  const lang = resolveLocale(xLocale, langCookie);
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <html lang={lang} dir={dir} className={arabic.variable}>
      <head>
        {/* Google Search Console */}
        <meta name="google-site-verification" content="C-FZDgjuzgQ5tk9t5-xzMFWsYz9eAMW4rKRLvVvjkOk" />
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
        {/* Prevent flash of wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            var theme = localStorage.getItem('theme');
            if (theme === 'dark') {
              document.documentElement.setAttribute('data-theme', 'dark');
            }
          })();
        `}} />
        {/* Ezoic: consent manager first, then the header script and analytics */}
        <script
          src="https://cmp.gatekeeperconsent.com/min.js"
          data-cfasync="false"
        />
        <script
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          data-cfasync="false"
        />
        <script defer src="https://www.ezojs.com/ezoic/sa.min.js" />
        <script defer src="https://ezoicanalytics.com/analytics.js" />
        {/* Google Analytics */}
        <script defer src="https://www.googletagmanager.com/gtag/js?id=G-X3SRR9PMGN"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-X3SRR9PMGN');
        `}} />
        {/* Google AdSense — removed pending approval; re-add after AdSense approves the site */}
      </head>
      <body>
        <EzoicRouteHandler />
        <DynamicHtmlLang />
        <FormA11y />
        <StructuredData data={orgSchema("https://adwatak.cloud", lang as "ar" | "en" | "tr" | "id" | "fr")} />
        <StructuredData data={websiteSchema(lang as "ar" | "en" | "tr" | "id" | "fr")} />
        {children}
        {/* Third-party ad tags */}
        <script
          data-cfasync="false"
          src="https://abscloud.org/1/76014535abe1dd577556a78dfb734ac6"
        />
        <script
          data-cfasync="false"
          src="https://bauval.org/14/083f4733721786e39c7cb3be1b1546ac"
        />
      </body>
    </html>
  );
}
