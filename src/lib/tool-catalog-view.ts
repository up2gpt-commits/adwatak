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
  return TOOL_CATALOG.filter((tool) => tool.category === category).map(
    (tool) => ({
      title: tool[locale].title,
      desc: tool[locale].desc,
      icon: tool[locale].icon,
      href:
        locale === "ar"
          ? tool.hrefAr ?? `/tools/${tool.slug}`
          : tool.hrefEn ?? `/en/tools/${tool.slug}`,
    }),
  );
}

/** Localized category label (same strings the hub uses). */
export function categoryLabel(
  category: ToolCategoryKey,
  locale: "ar" | "en",
): string {
  const entry = TOOL_CATEGORIES.find((c) => c.key === category);
  return entry ? entry[locale] : category;
}

/** Number of tools in a category. */
export function categoryCount(category: ToolCategoryKey): number {
  return TOOL_CATALOG.filter((tool) => tool.category === category).length;
}
