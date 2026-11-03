/**
 * روابط hreflang موحّدة لصفحات الأقسام (category).
 *
 * صفحات الأقسام موجودة في لغتين فقط (ar/en)، فيجب أن تُعلن كل لغة عن نفسها
 * وعن الأخرى + x-default، وإلا يُرفض عنقود hreflang بالكامل.
 */
const BASE = "https://adwatak.cloud";

export function categoryAlternates(slug: string): Record<string, string> {
  const ar = `${BASE}/category/${slug}`;
  return {
    ar,
    en: `${BASE}/en/category/${slug}`,
    "x-default": ar,
  };
}
