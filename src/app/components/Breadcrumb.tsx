"use client";

import { usePathname } from "next/navigation";

interface BreadcrumbProps {
  category: string;
  categorySlug: string;
  toolName: string;
  lang?: "ar" | "en" | "tr" | "id" | "fr";
}

function langFromPath(pathname: string): "ar" | "en" | "tr" | "id" | "fr" {
  const m = pathname.match(/^\/(en|tr|id|fr)(\/|$)/);
  return (m ? m[1] : "ar") as "ar" | "en" | "tr" | "id" | "fr";
}

// Valid category paths — only links to real pages.
// Keys include the localized slugs some Clients pass, so every tool page links to a live hub.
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
  image: "daily",      // image tools live under "daily" section
  pdf: "daily",        // pdf tools live under "daily" section
};

export default function Breadcrumb({ category, categorySlug, toolName, lang }: BreadcrumbProps) {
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

  // Build category link — only link to valid category pages
  const catPath = CATEGORY_PATHS[categorySlug] || null;
  const categoryHref = catPath ? `${prefix}/category/${catPath}` : null;

  return (
    <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
      <a href={homeHref} className="text-blue-600 no-underline">{homeText}</a>
      <span>›</span>
      {categoryHref ? (
        <a href={categoryHref} className="text-blue-600 no-underline">{category}</a>
      ) : (
        <span className="text-gray-400">{category}</span>
      )}
      <span>›</span>
      <span className="text-gray-500">{toolName}</span>
    </nav>
  );
}
