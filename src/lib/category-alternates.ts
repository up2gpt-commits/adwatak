/**
 * روابط hreflang موحّدة لصفحات الأقسام (category).
 *
 * صفحات الأقسام موجودة في أربع لغات (ar/en/tr/fr)، فيجب أن تُعلن كل لغة عن نفسها
 * وعن باقي اللغات + x-default، وإلا يُرفض عنقود hreflang بالكامل.
 */
const BASE = "https://adwatak.cloud";

export function categoryAlternates(slug: string): Record<string, string> {
  const ar = `${BASE}/category/${slug}`;
  return {
    ar,
    en: `${BASE}/en/category/${slug}`,
    tr: `${BASE}/tr/category/${slug}`,
    fr: `${BASE}/fr/category/${slug}`,
    "x-default": ar,
  };
}
