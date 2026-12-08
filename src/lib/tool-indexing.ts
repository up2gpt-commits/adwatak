/**
 * Temporary editorial noindex list.
 *
 * These tools remain available to visitors and stay in the catalog, but they are
 * excluded from Google/Bing indexes and from sitemap.xml until their content is
 * expanded or their claims are reviewed. Remove a slug from this set to re-enable
 * indexing immediately.
 */
export const NOINDEX_TOOL_SLUGS = new Set<string>([
  // Controversial health claim / pseudoscience
  "mosquito-repellent",
  // Accuracy-sensitive detection tools with limited editorial depth
  "ai-content-detector",
  "plagiarism-checker",
  // Security wording can mislead users; content is also below the editorial floor
  "encryption-tool",
  // Thin editorial content (under ~450 words of long-form Arabic copy)
  "pixel-converter",
  "pdf-compressor",
]);

export function isToolNoindex(slug: string): boolean {
  return NOINDEX_TOOL_SLUGS.has(slug);
}
