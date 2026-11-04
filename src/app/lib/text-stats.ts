const STOPWORDS = new Set([
  // English
  "the", "and", "for", "are", "but", "not", "you", "all", "any", "can", "had", "has", "have", "her", "his",
  "how", "its", "may", "new", "now", "old", "our", "out", "see", "she", "two", "use", "was", "who", "will",
  "with", "this", "that", "from", "they", "them", "then", "than", "into", "over", "such", "your", "about",
  "after", "before", "also", "been", "more", "most", "only", "some", "what", "when", "where", "which", "while",
  "would", "there", "their", "these", "those", "other", "very", "just", "does", "did", "doing", "should", "could",
  // Arabic
  "في", "من", "على", "إلى", "الى", "عن", "مع", "هذا", "هذه", "ذلك", "تلك", "أن", "إن", "كان", "كانت", "يكون",
  "هو", "هي", "هم", "نحن", "أنت", "أنا", "قد", "لقد", "ما", "لا", "لم", "لن", "كل", "بعض", "بعد", "قبل", "بين",
  "حتى", "إذا", "اذا", "كما", "أو", "او", "ثم", "لكن", "غير", "عند", "لأن", "لان", "به", "بها", "له", "لها",
]);

export interface KeywordDensity {
  word: string;
  count: number;
  density: number;
}

/** Top keywords by frequency, excluding short tokens and common stopwords. */
export function keywordDensity(text: string, limit = 5): KeywordDensity[] {
  const tokens = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const total = tokens.length;
  if (!total) return [];

  const counts = new Map<string, number>();
  for (const token of tokens) {
    if (token.length < 3 || STOPWORDS.has(token)) continue;
    counts.set(token, (counts.get(token) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({ word, count, density: (count / total) * 100 }));
}
