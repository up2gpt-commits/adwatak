import { getAllPosts } from "./blog";
import { getAllEnPosts } from "./blog-en";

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

  if (hasAr) langs.ar = `${BASE}/blog/${slug}`;
  if (hasEn) langs.en = `${BASE}/en/blog/${slug}`;

  // x-default = English when the English twin exists (site-wide fallback policy).
  // 7 Arabic-only posts have no English page — pointing x-default at /en there
  // would reference a 404/301, so those keep the only real URL (Arabic).
  if (hasEn) langs["x-default"] = `${BASE}/en/blog/${slug}`;
  else if (hasAr) langs["x-default"] = `${BASE}/blog/${slug}`;

  return langs;
}
