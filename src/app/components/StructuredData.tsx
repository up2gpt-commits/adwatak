// StructuredData — JSON-LD for SEO + GEO/AEO optimization
// Includes: Organization, WebPage, FAQ, Article, Breadcrumb, HowTo, Speakable
export default function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ══════════════════════════════════════════
// Core schemas (SEO)
// ══════════════════════════════════════════

export function orgSchema(pageUrl?: string, lang: "ar" | "en" | "tr" | "id" | "fr" = "ar") {
  const ORG_DESCS: Record<string, string> = {
    ar: "منصة أدوات مجانية — حاسبات مالية، أدوات إسلامية، مولدات، محولات وأكثر",
    en: "Free online tools platform — calculators, converters, generators. No signup required.",
    tr: "Ücretsiz çevrimiçi araç platformu — hesaplayıcılar, dönüştürücüler, oluşturucular. Kayıt gerekmez.",
    id: "Platform alat online gratis — kalkulator, konverter, generator. Tanpa registrasi.",
    fr: "Plateforme d'outils en ligne gratuits — calculatrices, convertisseurs, générateurs. Sans inscription.",
  };
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "أدواتك — Adwatak",
    url: pageUrl || "https://adwatak.cloud",
    logo: {
      "@type": "ImageObject",
      url: "https://adwatak.cloud/favicon.svg",
      width: 512,
      height: 512,
    },
    description: ORG_DESCS[lang] ?? ORG_DESCS.ar,
    sameAs: [
      // X/Twitter: the old @adawatak URL returns 404 and no active account is
      // linked from the site, so it is omitted rather than advertised.
      // Facebook: the vanity /adawatak slug resolves to an unrelated account
      // ("Adaw Atak"). Use the real page URL (same one linked in the site footer).
      "https://www.facebook.com/people/Adwatak-Cloud-%D8%A7%D8%AF%D9%88%D8%A7%D8%AA%D9%83/61590469507527/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@adwatak.cloud",
      contactType: "customer support",
    },
  };
}

export function websiteSchema(lang: "ar" | "en" | "tr" | "id" | "fr" = "ar") {
  const name = lang === "ar" ? "أدواتك" : "Adwatak";
  const DESCS: Record<string, string> = {
    ar: "مجموعة أدوات مجانية بالكامل باللغة العربية — حاسبات مالية، أدوات إسلامية، مولدات، محولات وأكثر",
    en: "Free online tools — calculators, converters, generators, and more. No signup required.",
    tr: "Ücretsiz çevrimiçi araçlar — hesaplayıcılar, dönüştürücüler, oluşturucular ve daha fazlası. Kayıt gerekmez.",
    id: "Alat online gratis — kalkulator, konverter, generator, dan lainnya. Tanpa registrasi.",
    fr: "Outils en ligne gratuits — calculatrices, convertisseurs, générateurs et plus encore. Sans inscription.",
  };
  const desc = DESCS[lang] ?? DESCS.en;
  const prefix = lang === "ar" ? "" : `${lang}/`;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: `https://adwatak.cloud/${prefix}`,
    description: desc,
    inLanguage: lang,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `https://adwatak.cloud/${prefix}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ══════════════════════════════════════════
// Tool schemas (per-tool pages)
// ══════════════════════════════════════════

// Kept for the existing Client.tsx call sites, but intentionally emits only a
// reference to the server-rendered WebPage entity. The full page data lives in
// generateToolSchemas(); two competing WebApplication blocks per page are what
// produced the duplicate Software App rows in Search Console.
export function toolSchema(
  name: string,
  description: string,
  url: string,
  lang: "ar" | "en" | "tr" | "id" | "fr" = "ar",
  category: string = "Finance"
) {
  const inLang =
    lang === "tr" ? "tr" : lang === "ar" ? "ar" : lang === "id" ? "id" : "en";
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name,
    description: description.slice(0, 200),
    url,
    inLanguage: inLang,
    applicationCategory: category || "Utility",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isPartOf: {
      "@type": "WebSite",
      name: "أدواتك — Adwatak",
      url: "https://adwatak.cloud/",
    },
    author: {
      "@type": "Organization",
      name: "Adwatak",
      url: "https://adwatak.cloud",
    },
  };
}

// ══════════════════════════════════════════
// GEO/AEO schemas
// ══════════════════════════════════════════

/**
 * GEO: Speakable schema — tells AI engines + voice assistants
 * which parts of the page are "speakable" and can be read aloud.
 * CRITICAL for: Alexa, Google Assistant, ChatGPT voice, Perplexity
 */
export function speakableSchema(cssSelectors: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "SpeakableSpecification",
    cssSelector: cssSelectors,
  };
}

/**
 * GEO/AEO: HowTo schema — step-by-step instructions
 * HUGE for Featured Snippets and AI engine answers
 */
export function howToSchema(
  name: string,
  description: string,
  steps: { name: string; text: string; url?: string }[],
  totalTime?: string,
  lang: "ar" | "en" | "tr" | "id" | "fr" = "ar"
) {
  const schemaLang = lang === "tr" ? "tr" : lang === "ar" ? "ar" : lang === "id" ? "id" : "en";
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    inLanguage: schemaLang,
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
      ...(step.url ? { url: step.url } : {}),
    })),
    ...(totalTime ? { totalTime } : {}),
  };
}

/**
 * GEO: Review/AggregateRating schema — trust signals
 * Helps AI engines identify "authoritative" content
 */
export function aggregateRatingSchema(
  itemName: string,
  ratingValue: number,
  reviewCount: number,
  bestRating: number = 5
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: itemName,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue,
      reviewCount,
      bestRating,
      worstRating: 1,
    },
  };
}

// ══════════════════════════════════════════
// FAQPage schema — use on each tool page
// CRITICAL for GEO: AI engines pull FAQ answers directly
// ══════════════════════════════════════════

export function faqSchema(
  questions: { question: string; answer: string }[],
  limit: number = 15
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.slice(0, limit).map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

// ══════════════════════════════════════════
// Breadcrumb schema
// ══════════════════════════════════════════

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// ══════════════════════════════════════════
// Article schema — blog posts
// ══════════════════════════════════════════

export function articleSchema(
  title: string,
  description: string,
  url: string,
  datePublished: string,
  dateModified: string,
  authorName: string = "Adwatak",
  imageUrl?: string,
  lang: "ar" | "en" | "tr" | "id" | "fr" = "ar"
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description.substring(0, 200),
    url,
    datePublished,
    dateModified,
    inLanguage: lang,
    author: {
      "@type": "Organization",
      name: authorName,
      url: "https://adwatak.cloud",
    },
    image: imageUrl || "https://adwatak.cloud/og-ar.png",
    publisher: {
      "@type": "Organization",
      name: "Adwatak",
      url: "https://adwatak.cloud",
      logo: {
        "@type": "ImageObject",
        url: "https://adwatak.cloud/favicon.svg",
      },
    },
  };
}

// ══════════════════════════════════════════
// GEO/AEO: Combined tool page schemas
// One function to generate ALL schemas for a tool page
// ══════════════════════════════════════════

interface ToolPageSchemas {
  toolName: string;
  toolDescription: string;
  toolUrl: string;
  lang: "ar" | "en" | "tr" | "id" | "fr";
  category: string;
  faqs: { question: string; answer: string }[];
  breadcrumbItems: { name: string; url: string }[];
  /** Optional: steps to use this tool (for HowTo schema) */
  steps?: { name: string; text: string }[];
  /** Optional: speakable CSS selectors */
  speakableSelectors?: string[];
  /** Optional: aggregate rating */
  rating?: { value: number; count: number };
}

export function allToolPageSchemas(schemas: ToolPageSchemas) {
  const {
    toolName,
    toolDescription,
    toolUrl,
    lang,
    category,
    faqs,
    breadcrumbItems,
    steps,
    speakableSelectors,
    rating,
  } = schemas;

  const result: Record<string, unknown>[] = [
    toolSchema(toolName, toolDescription, toolUrl, lang, category),
    faqSchema(faqs),
    breadcrumbSchema(breadcrumbItems),
  ];

  if (steps && steps.length > 0) {
    result.push(
      howToSchema(
        `كيفية استخدام ${toolName}`,
        toolDescription,
        steps,
        undefined,
        lang
      )
    );
  }

  if (speakableSelectors && speakableSelectors.length > 0) {
    result.push(speakableSchema(speakableSelectors));
  }

  if (rating) {
    result.push(
      aggregateRatingSchema(toolName, rating.value, rating.count)
    );
  }

  return result;
}
