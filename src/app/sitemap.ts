import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getAllEnPosts } from "@/lib/blog-en";
import { isToolNoindex } from "@/lib/tool-indexing";
import { getGoldLastUpdated } from "@/lib/daily-data";

export const revalidate = 900;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://adwatak.cloud";
  // Actual gold price timestamp (same source as /gold-price pages), not build time.
  const goldLastModified = await getGoldLastUpdated().catch(() => null);

  // /id, /tr and /fr are retired — they 301 to /en, so only ar + en belong here.
  const locales = ["", "en"] as const;

  const staticPaths = [
    "", "/about", "/privacy", "/terms", "/contact", "/blog", "/tools",
    "/hajj", "/hajj/2027-dates", "/hajj/cost-calculator", "/hajj/rituals", "/hajj/sacrifice-calculator", "/hajj/prayer-times", "/hajj/packing-list", "/hajj/talbiyah", "/hajj/pilgrim-card",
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

  const arTools = ([
    "age-calculator", "ai-content-detector", "arabic-lorem", "audio-extractor", "background-remover",
    "barcode-generator", "base64-encoder",
    "bio-generator", "bmi-calculator", "calorie-calculator", "car-installment",
    "color-converter", "compound-interest", "currency-converter", 
    "encoder", "gold-calculator", "hash-generator", "hijri-converter",
    "inheritance-calculator", "installment-calculator", "emi-calculator", "best-bank-egypt",
    "json-formatter", "loan-calculator", "mortgage-calculator",
    "name-generator", "number-to-words", "password-generator", "pdf-compressor",
    "pdf-merger", "pdf-splitter", "pdf-to-word", "prayer-times", "profit-margin",
    "qibla-direction", "qibla-camera", "qr-generator", "qr-reader", "random-number",
    "salary-calculator", "seo-audit", "social-character-counter", "stopwatch",
    "typing-test", "text-case", "text-cleaner", "text-compare",
    "vat-calculator", "whatsapp-link", "whatsapp-audio-stickers", "egyptian-audio-stickers", "word-counter", "zakat-calculator",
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
  ]).filter((slug) => !isToolNoindex(slug));

  // Arabic-only tools (no translated page yet) — listed for AR only.
  const arOnlyTools = ["menha-eligibility"];

  // English-only tools: the Arabic page is retired and 301s to /gold-price,
  // but the English tool page is still live, so it keeps its sitemap entry.
  const enOnlyTools = ["gold-and-currency-prices"];
  const enTools = [...arTools, ...enOnlyTools];

  // ── Dynamic blog data (slug drives hreflang; date drives lastmod) ──
  const arPosts = getAllPosts();
  const enPosts = getAllEnPosts();
  const arBlogSlugs = arPosts.map((p) => p.slug);
  const enBlogSlugs = enPosts.map((p) => p.slug);

  // locale:slug → the post's own date (never the build date)
  const postDate = new Map<string, string>();
  for (const { locale, posts } of [
    { locale: "", posts: arPosts },
    { locale: "en", posts: enPosts },
  ]) {
    for (const p of posts) postDate.set(`${locale}:${p.slug}`, p.date);
  }

  // slug → locales that actually have a post with that slug (drives hreflang truth)
  const slugLocaleMap = new Map<string, string[]>();
  for (const { locale, slugs } of [
    { locale: "", slugs: arBlogSlugs },
    { locale: "en", slugs: enBlogSlugs },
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
      // Self-referencing ar + en + x-default — must match the page's HTML exactly.
      const alternates: Record<string, string> = { ar: `${baseUrl}${path}` };
      for (const l of locales) {
        if (l === "") continue;
        alternates[l] = `${baseUrl}/${l}${path}`;
      }
      alternates["x-default"] = `${baseUrl}/en${path}`;
      entries.push({
        url,
        changeFrequency: path === "" ? "daily" as const : "weekly" as const,
        priority: path === "" ? 1.0 : path === "/en" ? 0.9 : 0.8,
        alternates: { languages: alternates },
      });
    }

    // Category pages — every locale serves a real 200 page (verified), so list them all
    for (const catPath of categoryPaths) {
      // Self-referencing ar + en + x-default — must match the page's HTML exactly.
      const catAlternates: Record<string, string> = { ar: `${baseUrl}${catPath}` };
      for (const l of locales) {
        if (l === "") continue;
        catAlternates[l] = `${baseUrl}/${l}${catPath}`;
      }
      catAlternates["x-default"] = `${baseUrl}/en${catPath}`;
      entries.push({
        url: `${baseUrl}${prefix}${catPath}`,
        changeFrequency: "weekly" as const,
        priority: locale === "" ? 0.8 : 0.7,
        alternates: { languages: catAlternates },
      });
    }
  }

  // Tool pages with hreflang
  const toolLocales = [
    { tools: arTools.filter((slug) => !arOnlyTools.includes(slug)), locale: "" },
    { tools: enTools.filter((slug) => !arOnlyTools.includes(slug)), locale: "en" },
  ] as const;

  for (const slug of arOnlyTools) {
    const url = `${baseUrl}/tools/${slug}`;
    entries.push({
      url,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      alternates: { languages: { ar: url, "x-default": url } },
    });
  }

  for (const { tools, locale: toolLocale } of toolLocales) {
    const prefix = toolLocale === "" ? "" : `/${toolLocale}`;
    for (const slug of tools) {
      const url = `${baseUrl}${prefix}/tools/${slug}`;
      // Self-referencing ar + en + x-default — must match the page's HTML exactly.
      const alternates: Record<string, string> = {};
      const enOnly = toolLocale === "en" && enOnlyTools.includes(slug);
      if (!enOnly) alternates.ar = `${baseUrl}/tools/${slug}`;
      for (const l of locales) {
        if (l === "") continue;
        alternates[l] = `${baseUrl}/${l}/tools/${slug}`;
      }
      alternates["x-default"] = `${baseUrl}/en/tools/${slug}`;
      entries.push({
        url,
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
      const lastModified = postDate.get(`${blogLocale}:${slug}`);
      // Only declare hreflang for locales that ACTUALLY have this slug.
      // Declaring a locale that 404s invalidates the whole cluster for Google.
      const alternates: Record<string, string> = {};
      for (const l of presentLocales(slug)) {
        alternates[l === "" ? "ar" : l] = `${localePath(l)}/${slug}`;
      }
      const hasAr = slugsWithLocale("", slug);
      const hasEn = slugsWithLocale("en", slug);
      // English is the x-default fallback, except for the 7 Arabic-only posts
      // whose /en URL does not exist (it must point at a real 200 page).
      if (hasEn) alternates["x-default"] = `${baseUrl}/en/blog/${slug}`;
      else if (hasAr) alternates["x-default"] = `${baseUrl}/blog/${slug}`;
      entries.push({
        url,
        // Real publish date from the post data — never the build date.
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly" as const,
        priority: blogLocale === "" ? 0.7 : 0.6,
        ...(Object.keys(alternates).length > 0 ? { alternates: { languages: alternates } } : {}),
      });
    }
  }

  // Arabic-only daily pages (no English parity yet). Daily values change in
  // place, so the URLs stay stable and only the rendered content is refreshed.
  const dailyPaths = [
    { path: "/gold-price", priority: 0.9, freq: "daily" as const },
    { path: "/gold-price/saudi-arabia", priority: 0.9, freq: "daily" as const },
    { path: "/gold-price/egypt", priority: 0.9, freq: "daily" as const },
    { path: "/gold-price/uae", priority: 0.9, freq: "daily" as const },
    { path: "/hijri-date/today", priority: 0.9, freq: "daily" as const },
    { path: "/prayer-times", priority: 0.9, freq: "daily" as const },
    { path: "/prayer-times/riyadh", priority: 0.9, freq: "daily" as const },
    { path: "/prayer-times/makkah", priority: 0.9, freq: "daily" as const },
    { path: "/prayer-times/cairo", priority: 0.9, freq: "daily" as const },
    { path: "/prayer-times/dubai", priority: 0.9, freq: "daily" as const },
  ];
  for (const daily of dailyPaths) {
    const isGold = daily.path.startsWith("/gold-price");
    // Gold pages change with every price update → use the real update time.
    // When the source is unreachable we omit lastmod instead of inventing one.
    const lastModified = isGold ? goldLastModified : new Date();
    entries.push({
      url: `${baseUrl}${daily.path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: daily.freq,
      priority: daily.priority,
    });
  }

  // Daily gold analysis: Arabic + English hubs. Dated reports are linked from
  // the archive and carry their own canonical/hreflang.
  const analysisLanguages = {
    ar: `${baseUrl}/analysis`,
    en: `${baseUrl}/en/analysis`,
    "x-default": `${baseUrl}/en/analysis`,
  };
  const analysisArchiveLanguages = {
    ar: `${baseUrl}/analysis/archive`,
    en: `${baseUrl}/en/analysis/archive`,
    "x-default": `${baseUrl}/en/analysis/archive`,
  };
  const analysisLastModified = new Date();
  entries.push(
    {
      url: `${baseUrl}/analysis`,
      lastModified: analysisLastModified,
      changeFrequency: "daily" as const,
      priority: 0.9,
      alternates: { languages: analysisLanguages },
    },
    {
      url: `${baseUrl}/en/analysis`,
      lastModified: analysisLastModified,
      changeFrequency: "daily" as const,
      priority: 0.9,
      alternates: { languages: analysisLanguages },
    },
    {
      url: `${baseUrl}/analysis/archive`,
      lastModified: analysisLastModified,
      changeFrequency: "daily" as const,
      priority: 0.7,
      alternates: { languages: analysisArchiveLanguages },
    },
    {
      url: `${baseUrl}/en/analysis/archive`,
      lastModified: analysisLastModified,
      changeFrequency: "daily" as const,
      priority: 0.7,
      alternates: { languages: analysisArchiveLanguages },
    },
    {
      url: `${baseUrl}/gramak/privacy`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    }
  );

  return entries;
}
