"use client";

import { usePathname } from "next/navigation";
import { TOOL_CATEGORY } from "@/app/lib/tool-category-map";

type Lang = "ar" | "en" | "tr" | "id" | "fr";

interface BreadcrumbProps {
  category: string;
  categorySlug: string;
  toolName: string;
  lang?: Lang;
  /** Optional hub URL; keeps the visible trail in sync with the page's JSON-LD. */
  categoryHref?: string;
}

function langFromPath(pathname: string): Lang {
  const m = pathname.match(/^\/(en|tr|id|fr)(\/|$)/);
  return (m ? m[1] : "ar") as Lang;
}

function slugFromPath(pathname: string): string {
  const m = pathname.match(/\/tools\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

// Valid category paths — legacy slugs are kept as a fallback for pages that
// are not in TOOL_CATEGORY (custom clients), and always point at a live hub.
const CATEGORY_PATHS: Record<string, string> = {
  calculators: "calculators",
  calculatrices: "calculators",
  converters: "converters",
  text: "text",
  "text-tools": "text",
  generators: "generators",
  dev: "dev",
  "developer-tools": "dev",
  seo: "dev",
  "security-tools": "dev",
  islamic: "islamic",
  daily: "daily",
  tools: "daily",
  "utility-tools": "daily",
  "outils-utilitaires": "daily",
  "social-tools": "daily",
  "outils-sociaux": "daily",
  image: "daily",
  pdf: "daily",
};

const CATEGORY_LABELS: Record<string, Record<Lang, string>> = {
  calculators: { ar: "حاسبات مالية", en: "Calculators", tr: "Finansal", id: "Keuangan", fr: "Finance" },
  converters: { ar: "محولات", en: "Converters", tr: "Dönüştürücüler", id: "Konverter", fr: "Convertisseurs" },
  text: { ar: "أدوات نصية", en: "Text Tools", tr: "Metin", id: "Teks", fr: "Texte" },
  generators: { ar: "مولدات", en: "Generators", tr: "Oluşturucular", id: "Generator", fr: "Générateurs" },
  dev: { ar: "تطوير ويب", en: "Dev Tools", tr: "Geliştirici", id: "Pengembang", fr: "Développement" },
  islamic: { ar: "أدوات إسلامية", en: "Islamic Tools", tr: "İslami", id: "Islami", fr: "Islamique" },
  daily: { ar: "أدوات يومية", en: "Daily Tools", tr: "Diğer", id: "Lainnya", fr: "Autres" },
};

export default function Breadcrumb({ category, categorySlug, toolName, lang, categoryHref: customCategoryHref }: BreadcrumbProps) {
  const pathname = usePathname() || "/";
  const active = lang ?? langFromPath(pathname);
  const homeText =
    active === "ar" ? "الرئيسية"
    : active === "tr" ? "Ana Sayfa"
    : active === "id" ? "Beranda"
    : active === "fr" ? "Accueil"
    : "Home";
  const homeHref = active === "ar" ? "/" : `/${active}`;
  const prefix = active === "ar" ? "" : `/${active}`;

  // The catalog is the source of truth. This fixes stale/mislabelled breadcrumbs
  // such as the age calculator being filed under "Islamic tools".
  // A custom hub overrides the catalog so the visible trail matches the
  // breadcrumb JSON-LD emitted by the page.
  const categoryKey = customCategoryHref ? null : (TOOL_CATEGORY[slugFromPath(pathname)] ?? CATEGORY_PATHS[categorySlug] ?? null);
  const categoryLabel = customCategoryHref ? category : categoryKey ? (CATEGORY_LABELS[categoryKey]?.[active] ?? category) : category;
  const categoryHref = customCategoryHref ?? (categoryKey ? `${prefix}/category/${categoryKey}` : null);

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-5 flex items-center gap-2">
      <a href={homeHref} className="text-blue-600 no-underline hover:underline">{homeText}</a>
      <span aria-hidden="true" className="text-gray-400">›</span>
      {categoryHref ? (
        <a href={categoryHref} className="text-blue-600 no-underline hover:underline">{categoryLabel}</a>
      ) : (
        <span className="text-gray-500">{categoryLabel}</span>
      )}
      <span aria-hidden="true" className="text-gray-400">›</span>
      <span className="text-gray-700 font-medium" aria-current="page">{toolName}</span>
    </nav>
  );
}
