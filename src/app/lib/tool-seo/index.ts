import type { SeoFaq, SeoHeading, SeoLang, ToolSeoEntry, ToolSeoMap } from "./types";
import { health } from "./health";
import { islamic } from "./islamic";
import { finance } from "./finance";
import { codes } from "./codes";
import { writing } from "./writing";
import { documents } from "./documents";
import { images } from "./images";
import { daily } from "./daily";
import { extra } from "./extra";
import { extra2 } from "./extra2";
import { extra3 } from "./extra3";
import { batchA } from "./batchA";
import { batchB } from "./batchB";
import { batchC } from "./batchC";
import { batchF } from "./batchF";
import { batchG } from "./batchG";
import { extra4 } from "./extra4";
import { nightly } from "./nightly";

export type { SeoFaq, SeoHeading, SeoLang, ToolSeoEntry, ToolSeoMap };

/**
 * سجل محتوى SEO العميق — نقطة الوصول الوحيدة.
 * لإضافة محتوى أداة: افتح ملف العنقود المناسب وأضف مدخلًا بنفس الـ slug.
 */
const CLUSTERS: Record<string, ToolSeoMap>[] = [
  islamic,
  health,
  finance,
  codes,
  writing,
  documents,
  images,
  daily,
];

const REGISTRY: Record<string, ToolSeoMap> = CLUSTERS.reduce(
  (acc, cluster) => {
    for (const [slug, entry] of Object.entries(cluster)) {
      acc[slug] = { ...(acc[slug] ?? {}), ...entry };
    }
    return acc;
  },
  {} as Record<string, ToolSeoMap>
);

// ترجمة الأقسام العميقة للغات الرقيقة — تُلحَق بأقسام H2 الموجودة بدل استبدالها.
for (const [slug, langMap] of [
  ...Object.entries(extra),
  ...Object.entries(extra2),
  ...Object.entries(extra3),
  ...Object.entries(extra4),
]) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      headings: [...(prev?.headings ?? []), ...(e.headings ?? [])],
    };
  }
}

// Batch A replaces the thin English heading set rather than appending to it,
// so each English page has exactly one H2 per Arabic body H2, in order.
for (const [slug, langMap] of Object.entries(batchA)) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      headings: e.headings ?? prev?.headings ?? [],
      faqs: e.faqs ?? prev?.faqs ?? [],
    };
  }
}

// Batch B replaces the English heading set for the six parity pages, so each
// English page has exactly one H2 per Arabic body H2, in order.
for (const [slug, langMap] of Object.entries(batchB)) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      headings: e.headings ?? prev?.headings ?? [],
      faqs: e.faqs ?? prev?.faqs ?? [],
    };
  }
}

// Batch C completes English parity for the remaining tool pages and narrows
// the page-level FAQ sets to the Arabic source.
for (const [slug, langMap] of Object.entries(batchC)) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      headings: e.headings ?? prev?.headings ?? [],
      faqs: e.faqs ?? prev?.faqs ?? [],
    };
  }
}

// Batch F replaces the qibla-camera heading set with six camera-specific
// sections; the bearing maths stays on qibla-direction.
for (const [slug, langMap] of Object.entries(batchF)) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      headings: e.headings ?? prev?.headings ?? [],
      faqs: e.faqs ?? prev?.faqs ?? [],
    };
  }
}

// Batch G mirrors the six qibla-direction body H2s in English and clears the
// old tool-seo FAQ set; the page-level FAQ array is the single source.
for (const [slug, langMap] of Object.entries(batchG)) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      headings: e.headings ?? prev?.headings ?? [],
      faqs: e.faqs ?? prev?.faqs ?? [],
    };
  }
}

// دفعات الليلية (cron): تُلحق أقسامًا وأسئلة جديدة، ولا تستبدل أي محتوى قائم.
// العنوان/الوصف يُؤخذان من الدفعة فقط لو موجودين، لأن باقي المداخل بلا title.
for (const [slug, langMap] of Object.entries(nightly)) {
  REGISTRY[slug] = REGISTRY[slug] ?? {};
  for (const [lang, e] of Object.entries(langMap)) {
    const key = lang as SeoLang;
    const prev = REGISTRY[slug][key];
    REGISTRY[slug][key] = {
      ...(prev ?? {}),
      title: e.title ?? prev?.title,
      description: e.description ?? prev?.description,
      headings: [...(prev?.headings ?? []), ...(e.headings ?? [])],
      faqs: [...(prev?.faqs ?? []), ...(e.faqs ?? [])],
    };
  }
}

// /id, /tr and /fr are retired — unknown or retired codes fall back to Arabic.
const ACTIVE_LANGS = ["ar", "en"] as const;

function normalizeLang(lang?: string): SeoLang {
  return (ACTIVE_LANGS as readonly string[]).includes(lang ?? "")
    ? (lang as SeoLang)
    : "ar";
}

/** محتوى أداة بلغة محددة (أو undefined لو مفيش محتوى بعد) */
export function getToolSeo(slug: string, lang?: string): ToolSeoEntry | undefined {
  const entry = REGISTRY[slug];
  if (!entry) return undefined;
  return entry[normalizeLang(lang)];
}

/** أقسام H2 بكلمات مفتاحية */
export function getToolSeoHeadings(slug: string, lang?: string): SeoHeading[] {
  return getToolSeo(slug, lang)?.headings ?? [];
}

/** أسئلة شائعة إضافية بصيغة البحث */
export function getToolSeoFaqs(slug: string, lang?: string): SeoFaq[] {
  return getToolSeo(slug, lang)?.faqs ?? [];
}

/** اللقب/الوصف — مع رجوع آمن للقيم الافتراضية */
export function getToolSeoTitle(slug: string, lang?: string): string | undefined {
  const t = getToolSeo(slug, lang)?.title;
  return typeof t === "string" && t.trim().length > 0 ? t.trim() : undefined;
}

export function getToolSeoDescription(slug: string, lang?: string): string | undefined {
  const d = getToolSeo(slug, lang)?.description;
  return typeof d === "string" && d.trim().length > 0 ? d.trim() : undefined;
}

/** استخراج الـ slug من مسار الصفحة الحالي (يعمل مع كل اللغات) */
export function slugFromPathname(pathname: string | null | undefined): string | undefined {
  if (!pathname) return undefined;
  const clean = pathname.split("?")[0].split("#")[0];
  const m = clean.match(/\/tools\/([^/]+)\/?$/);
  return m ? decodeURIComponent(m[1]) : undefined;
}

/** استخراج اللغة من مسار الصفحة */
export function langFromPathname(pathname: string | null | undefined): SeoLang {
  if (!pathname) return "ar";
  const m = pathname.match(/^\/(en|tr|id|fr)(\/|$)/);
  return m ? (m[1] as SeoLang) : "ar";
}
