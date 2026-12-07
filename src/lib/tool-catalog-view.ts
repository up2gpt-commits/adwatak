import {
  TOOL_CATALOG,
  TOOL_CATEGORIES,
  type ToolCategoryKey,
} from "./tool-catalog";

export interface CategoryToolRow {
  title: string;
  desc: string;
  icon: string;
  href: string;
}

/** Tools for one category, in catalogue order, localized for the page. */
export function categoryTools(
  category: ToolCategoryKey,
  locale: "ar" | "en",
): CategoryToolRow[] {
  return TOOL_CATALOG.filter(
    (tool) => tool.category === category && (locale === "ar" || tool.en),
  ).map((tool) => {
    const copy = locale === "ar" ? tool.ar : tool.en!;
    return {
      title: copy.title,
      desc: copy.desc,
      icon: copy.icon,
      href:
        locale === "ar"
          ? tool.hrefAr ?? `/tools/${tool.slug}`
          : tool.hrefEn ?? `/en/tools/${tool.slug}`,
    };
  });
}

/** Localized category label (same strings the hub uses). */
export function categoryLabel(
  category: ToolCategoryKey,
  locale: "ar" | "en",
): string {
  const entry = TOOL_CATEGORIES.find((c) => c.key === category);
  return entry ? entry[locale] : category;
}

/** Number of tools in a category for the requested locale. */
export function categoryCount(
  category: ToolCategoryKey,
  locale: "ar" | "en" = "ar",
): number {
  return TOOL_CATALOG.filter(
    (tool) => tool.category === category && (locale === "ar" || tool.en),
  ).length;
}
