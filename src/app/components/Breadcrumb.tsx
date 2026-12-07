"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOL_CATEGORY } from "@/app/lib/tool-category-map";

type Lang = "ar" | "en" | "tr" | "id" | "fr";

interface BreadcrumbProps {
  category: string;
  categorySlug: string;
  toolName: string;
  lang?: Lang;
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

export default function Breadcrumb({
  category,
  categorySlug,
  toolName,
  lang,
  categoryHref: customCategoryHref,
}: BreadcrumbProps) {
  const pathname = usePathname() || "/";
  const active = lang ?? langFromPath(pathname);
  const homeText =
    active === "ar"
      ? "الرئيسية"
      : active === "tr"
        ? "Ana Sayfa"
        : active === "id"
          ? "Beranda"
          : active === "fr"
            ? "Accueil"
            : "Home";
  const homeHref = active === "ar" ? "/" : `/${active}`;
  const prefix = active === "ar" ? "" : `/${active}`;

  const categoryKey = customCategoryHref
    ? null
    : (TOOL_CATEGORY[slugFromPath(pathname)] ?? CATEGORY_PATHS[categorySlug] ?? null);
  const categoryLabel = customCategoryHref
    ? category
    : categoryKey
      ? (CATEGORY_LABELS[categoryKey]?.[active] ?? category)
      : category;
  const categoryHref =
    customCategoryHref ?? (categoryKey ? `${prefix}/category/${categoryKey}` : null);

  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-gray-500">
      <Link href={homeHref} className="text-blue-600 no-underline hover:underline">
        {homeText}
      </Link>
      <span aria-hidden="true" className="text-gray-400">›</span>
      {categoryHref ? (
        <Link href={categoryHref} className="text-blue-600 no-underline hover:underline">
          {categoryLabel}
        </Link>
      ) : (
        <span className="text-gray-500">{categoryLabel}</span>
      )}
      <span aria-hidden="true" className="text-gray-400">›</span>
      <span className="font-medium text-gray-700" aria-current="page">
        {toolName}
      </span>
    </nav>
  );
}
