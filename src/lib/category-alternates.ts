/**
 * روابط hreflang موحّدة لصفحات الأقسام (category).
 *
 * صفحات الأقسام موجودة في لغتين فقط (ar/en)، فيجب أن تُعلن كل لغة عن نفسها
 * وعن الأخرى + x-default، وإلا يُرفض عنقود hreflang بالكامل.
 */
const BASE = "https://adwatak.cloud";

export function categoryAlternates(slug: string): Record<string, string> {
  const ar = `${BASE}/category/${slug}`;
  const en = `${BASE}/en/category/${slug}`;
  return {
    ar,
    en,
    // x-default is the unmatched-language fallback → English, matching the HTML
    // on every other page type.
    "x-default": en,
  };
}
