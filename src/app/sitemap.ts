import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getAllEnPosts } from "@/lib/blog-en";
import { getAllTrPosts } from "@/lib/blog-tr";
import { getAllIdPosts } from "@/lib/blog-id";
import { getAllFRPosts } from "@/lib/blog-fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://adwatak.cloud";
  const lastmod = new Date().toISOString().split("T")[0];

  const locales = ["", "en", "tr", "id", "fr"] as const;

  const staticPaths = [
    "", "/about", "/privacy", "/terms", "/contact", "/blog",
  ];

  const categoryPaths = [
    "/category/calculators",
    "/category/converters",
    "/category/text",
    "/category/generators",
    "/category/dev",
    "/category/islamic",
    "/category/daily",
  ];

  const arTools = [
    "age-calculator", "ai-content-detector", "arabic-lorem", "background-remover",
    "barcode-generator", "base64-encoder",
    "bio-generator", "bmi-calculator", "calorie-calculator", "car-installment",
    "color-converter", "compound-interest", "currency-converter", "emi-calculator",
    "encoder", "gold-calculator", "gold-and-currency-prices", "hash-generator", "hijri-converter",
    "inheritance-calculator", "installment-calculator",
    "json-formatter", "loan-calculator", "mortgage-calculator",
    "name-generator", "number-to-words", "password-generator", "pdf-compressor",
    "pdf-merger", "pdf-splitter", "pdf-to-word", "prayer-times", "profit-margin",
    "qibla-direction", "qibla-camera", "qr-generator", "qr-reader", "random-number",
    "salary-calculator", "seo-audit", "social-character-counter", "stopwatch",
    "typing-test", "text-case", "text-cleaner", "text-compare",
    "vat-calculator", "whatsapp-link", "word-counter", "zakat-calculator",
    "plagiarism-checker", "grammar-checker", "paraphrasing-tool", "image-resizer",
    "image-compressor", "youtube-thumbnail-downloader", "css-minifier",
    "markdown-editor", "ip-lookup", "seo-content-generator",
    "ai-essay-writer", "date-duration", "image-to-text",
    "food-calorie-analyzer", "umrah-calculator", "fidyah-kaffarah",
    "encryption-tool", "percentage-calculator",
    "temperature-converter", "mosquito-repellent",
    "image-to-pdf", "invoice-generator",
    "keyword-research",
    "tasbeeh-counter", "unit-converter", "uuid-generator",
    "pregnancy-calculator",
    "ovulation-calculator",
    "word-to-pdf",
    "pdf-to-jpg",
    "saudi-salary-calculator",
    "uae-salary-calculator",
    "ats-resume-checker",
    "silence-remover",
    "video-silence-remover",
    "ideal-weight",
    "lorem-ipsum",
    "pixel-converter",
    "signature-maker",
    "timezone-converter",
    "today-matches",
  ];

  const enTools = arTools.filter(t => t !== "seo-content-generator" || true);
  const trTools = [...enTools];
  const idTools = [...enTools];
  const frTools = [...enTools];

  // ── Dynamic blog slugs from actual data ──
  const arBlogSlugs = getAllPosts().map((p) => p.slug);
  const enBlogSlugs = getAllEnPosts().map((p) => p.slug);
  const trBlogSlugs = getAllTrPosts().map((p) => p.slug);
  const idBlogSlugs = getAllIdPosts().map((p) => p.slug);
  const frBlogSlugs = getAllFRPosts().map((p) => p.slug);

  // slug → locales that actually have a post with that slug (drives hreflang truth)
  const slugLocaleMap = new Map<string, string[]>();
  for (const { locale, slugs } of [
    { locale: "", slugs: arBlogSlugs },
    { locale: "en", slugs: enBlogSlugs },
    { locale: "tr", slugs: trBlogSlugs },
    { locale: "id", slugs: idBlogSlugs },
    { locale: "fr", slugs: frBlogSlugs },
  ]) {
    for (const s of slugs) {
      const arr = slugLocaleMap.get(s) ?? [];
      if (!arr.includes(locale)) arr.push(locale);
      slugLocaleMap.set(s, arr);
    }
  }
  const presentLocales = (slug: string) => slugLocaleMap.get(slug) ?? [];
  const slugsWithLocale = (locale: string, slug: string) =>
    (slugLocaleMap.get(slug) ?? []).includes(locale);

  const entries: MetadataRoute.Sitemap = [];

  // Static pages + categories with hreflang
  for (const locale of locales) {
    const prefix = locale === "" ? "" : `/${locale}`;

    // Static pages
    for (const path of staticPaths) {
      const url = `${baseUrl}${prefix}${path}`;
      const alternates: Record<string, string> = {};
      for (const l of locales) {
        alternates[l === "" ? "x-default" : l] = `${baseUrl}${l === "" ? "" : `/${l}`}${path}`;
      }
      entries.push({
        url,
        lastModified: lastmod,
        changeFrequency: path === "" ? "daily" as const : "weekly" as const,
        priority: path === "" ? 1.0 : path === "/en" || path === "/tr" || path === "/id" || path === "/fr" ? 0.9 : 0.8,
        alternates: { languages: alternates },
      });
    }

    // Category pages — every locale serves a real 200 page (verified), so list them all
    for (const catPath of categoryPaths) {
      const catAlternates: Record<string, string> = {};
      for (const l of locales) {
        catAlternates[l === "" ? "x-default" : l] = `${baseUrl}${l === "" ? "" : `/${l}`}${catPath}`;
      }
      entries.push({
        url: `${baseUrl}${prefix}${catPath}`,
        lastModified: lastmod,
        changeFrequency: "weekly" as const,
        priority: locale === "" ? 0.8 : 0.7,
        alternates: { languages: catAlternates },
      });
    }
  }

  // Tool pages with hreflang
  const toolLocales = [
    { tools: arTools, locale: "" },
    { tools: enTools, locale: "en" },
    { tools: trTools, locale: "tr" },
    { tools: idTools, locale: "id" },
    { tools: frTools, locale: "fr" },
  ] as const;

  for (const { tools, locale: toolLocale } of toolLocales) {
    const prefix = toolLocale === "" ? "" : `/${toolLocale}`;
    for (const slug of tools) {
      const url = `${baseUrl}${prefix}/tools/${slug}`;
      const alternates: Record<string, string> = {};
      for (const l of locales) {
        alternates[l === "" ? "x-default" : l] = `${baseUrl}${l === "" ? "" : `/${l}`}/tools/${slug}`;
      }
      entries.push({
        url,
        lastModified: lastmod,
        changeFrequency: "weekly" as const,
        priority: toolLocale === "" ? 0.9 : 0.8,
        alternates: { languages: alternates },
      });
    }
  }

  // Blog posts with hreflang — dynamic from actual blog data
  const blogEntries = [
    { slugs: arBlogSlugs, locale: "" },
    { slugs: enBlogSlugs, locale: "en" },
    { slugs: trBlogSlugs, locale: "tr" },
    { slugs: idBlogSlugs, locale: "id" },
    { slugs: frBlogSlugs, locale: "fr" },
  ] as const;

  for (const { slugs, locale: blogLocale } of blogEntries) {
    const prefix = blogLocale === "" ? "" : `/${blogLocale}`;
    const localePath = (l: string) =>
      l === ""
        ? `${baseUrl}/blog`
        : l === "ar"
          ? `${baseUrl}/blog`
          : `${baseUrl}/${l}/blog`;
    for (const slug of slugs) {
      const url = `${baseUrl}${prefix}/blog/${slug}`;
      // Only declare hreflang for locales that ACTUALLY have this slug.
      // Declaring a locale that 404s invalidates the whole cluster for Google.
      const alternates: Record<string, string> = {};
      for (const l of presentLocales(slug)) {
        alternates[l === "" ? "ar" : l] = `${localePath(l)}/${slug}`;
      }
      const hasAr = slugsWithLocale("", slug);
      const hasEn = slugsWithLocale("en", slug);
      if (hasAr || hasEn) {
        alternates["x-default"] = hasAr
          ? `${baseUrl}/blog/${slug}`
          : `${baseUrl}/en/blog/${slug}`;
      }
      entries.push({
        url,
        lastModified: lastmod,
        changeFrequency: "monthly" as const,
        priority: blogLocale === "" ? 0.7 : 0.6,
        ...(Object.keys(alternates).length > 0 ? { alternates: { languages: alternates } } : {}),
      });
    }
  }

  return entries;
}
