/**
 * Temporary editorial noindex list.
 *
 * These tools remain available to visitors and stay in the catalog, but they are
 * excluded from Google/Bing indexes and from sitemap.xml until their content is
 * expanded or their claims are reviewed. Remove a slug from this set to re-enable
 * indexing immediately.
 *
 * Dec 2026 audit: ai-content-detector, plagiarism-checker, encryption-tool,
 * pixel-converter and pdf-compressor now render 500+ Arabic / 1000+ English
 * words and are back in the sitemap. mosquito-repellent stays noindex because
 * the ultrasonic-repellent claim is unproven.
 */
export const NOINDEX_TOOL_SLUGS = new Set<string>([
  // Controversial health claim / pseudoscience
  "mosquito-repellent",
]);

export function isToolNoindex(slug: string): boolean {
  return NOINDEX_TOOL_SLUGS.has(slug);
}
