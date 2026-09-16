import { getAllPosts } from "./blog";
import { getAllEnPosts } from "./blog-en";
import { getAllTrPosts } from "./blog-tr";
import { getAllIdPosts } from "./blog-id";
import { getAllFRPosts } from "./blog-fr";

const BASE = "https://adwatak.cloud";

/**
 * hreflang map for a blog post slug.
 *
 * Only locales that ACTUALLY contain a post with this slug are declared.
 * Declaring a locale whose URL 404s invalidates the entire hreflang cluster
 * for Google, so this must stay in sync with the real blog data files.
 *
 * The Arabic blog is served from the root (no /ar prefix).
 */
export function blogAlternates(slug: string): Record<string, string> {
  const langs: Record<string, string> = {};

  const hasAr = getAllPosts().some((p) => p.slug === slug);
  const hasEn = getAllEnPosts().some((p) => p.slug === slug);
  const hasTr = getAllTrPosts().some((p) => p.slug === slug);
  const hasId = getAllIdPosts().some((p) => p.slug === slug);
  const hasFr = getAllFRPosts().some((p) => p.slug === slug);

  if (hasAr) langs.ar = `${BASE}/blog/${slug}`;
  if (hasEn) langs.en = `${BASE}/en/blog/${slug}`;
  if (hasTr) langs.tr = `${BASE}/tr/blog/${slug}`;
  if (hasId) langs.id = `${BASE}/id/blog/${slug}`;
  if (hasFr) langs.fr = `${BASE}/fr/blog/${slug}`;

  // x-default: السوق الأساسي (العربية) وإلا الإنجليزية، وإلا نسخة اللغة الوحيدة نفسها.
  // بدونه يفقد العنقود لغة fallback ويُرفض إعلان hreflang للصفحة.
  if (hasAr) langs["x-default"] = `${BASE}/blog/${slug}`;
  else if (hasEn) langs["x-default"] = `${BASE}/en/blog/${slug}`;
  else if (hasTr) langs["x-default"] = `${BASE}/tr/blog/${slug}`;
  else if (hasId) langs["x-default"] = `${BASE}/id/blog/${slug}`;
  else if (hasFr) langs["x-default"] = `${BASE}/fr/blog/${slug}`;

  return langs;
}
