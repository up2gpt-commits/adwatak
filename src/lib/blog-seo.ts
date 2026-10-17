/**
 * Shared SEO helpers for blog article pages across all locales.
 *
 * Why this file exists: the five `blog/[slug]/page.tsx` files (ar/en/tr/id/fr) each
 * carried their own copy of the FAQ extractor, so fixes had to be applied 5 times and
 * drifted apart. Everything locale-agnostic lives here now.
 */

export type Faq = { question: string; answer: string };

const FAQ_HEADING =
  /(?:faq|frequently asked|أسئلة|أسئله|الأسئلة|sıkça sorulan|sikca sorulan|pertanyaan yang sering|questions fréquentes|questions frequentes)/i;
const QUESTION_END = /[?؟]\s*$/;
const MAX_FAQS = 12;

function stripTags(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extract visible Q/A pairs from article HTML.
 *
 * Handles both markup styles that exist in the content set:
 *   1. <h3>Question?</h3><p>Answer</p>                     (classic pattern)
 *   2. <h2>FAQ</h2> … <h2|h3>Question?</h2|h3><p>Answer…</p> (section headed "FAQ"/"الأسئلة الشائعة")
 * A heading only counts as a question when it ends with "?"/"؟", is short, and is
 * followed by real prose — so ordinary section headings are never turned into FAQs.
 */
export function extractFaqFromHtml(html: string): Faq[] {
  if (!html) return [];

  type Block = { level: number; title: string; body: string };
  const blocks: Block[] = [];
  const heading = /<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi;
  const marks: { start: number; end: number; level: number; title: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = heading.exec(html)) !== null) {
    marks.push({ start: m.index, end: heading.lastIndex, level: Number(m[1]), title: stripTags(m[2]) });
  }
  for (let i = 0; i < marks.length; i++) {
    const cur = marks[i];
    const next = marks[i + 1];
    blocks.push({
      level: cur.level,
      title: cur.title,
      body: stripTags(html.slice(cur.end, next ? next.start : html.length)),
    });
  }

  const faqs: Faq[] = [];
  const seen = new Set<string>();
  const add = (question: string, answer: string) => {
    const q = stripTags(question);
    const a = stripTags(answer);
    if (!q || q.length > 220 || !a || a.length < 25) return;
    const key = q.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    faqs.push({ question: q, answer: a });
  };

  let inFaqSection = false;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const isFaqHeading = FAQ_HEADING.test(b.title);
    if (b.level <= 2) inFaqSection = isFaqHeading;
    // the section title itself ("Frequently Asked Questions" / "الأسئلة الشائعة") is not a question
    if (isFaqHeading) continue;
    const isQuestion = QUESTION_END.test(b.title) || (inFaqSection && b.title.length > 3);
    if (!isQuestion) continue;
    // answer = prose between this heading and the next heading
    const answer = blocks[i].body.split(/\s{2,}/).join(" ").trim();
    if (!answer) continue;
    add(b.title, answer.slice(0, 900));
    if (faqs.length >= MAX_FAQS) break;
  }

  // Legacy markup used by older articles: <p>Q: question</p><p>A: answer</p>
  // (localized prefixes: Q/S/T/س for the question, A/R/C/J/ج for the answer)
  if (faqs.length < MAX_FAQS) {
    const pair =
      /<p[^>]*>\s*(?:Q|S|T|س)\s*[:：]\s*([\s\S]{10,300}?)<\/p>\s*<p[^>]*>\s*(?:A|R|C|J|ج)\s*[:：]\s*([\s\S]*?)<\/p>/gi;
    let pm: RegExpExecArray | null;
    while ((pm = pair.exec(html)) !== null && faqs.length < MAX_FAQS) {
      add(pm[1], pm[2]);
    }
  }

  return faqs;
}

/** FAQPage JSON-LD — only emitted when there are enough visible pairs to be legitimate. */
export function buildFaqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** BreadcrumbList JSON-LD matching the visible breadcrumb on article pages. */
export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Keep the SERP title inside Google's ~60 character display window.
 * Appends the brand when it fits, otherwise returns a word-boundary trimmed title.
 */
export function fitSerpTitle(title: string, brand: string, max = 60): string {
  const t = (title || "").trim().replace(/\s+/g, " ");
  const withBrand = `${t} — ${brand}`;
  if (withBrand.length <= max) return withBrand;
  if (t.length <= max) return t;
  // no ellipsis: Google renders <title> verbatim and a mid-title "…" looks auto-generated
  return clipWords(t, max, false, false);
}

/**
 * Keep the meta description inside the ~160 character snippet window so Google shows
 * the full sentence instead of cutting it mid-word.
 */
export function fitMetaDescription(text: string, max = 158): string {
  const t = stripTags(text || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return clipWords(t, max, true);
}

/** Cut at a word boundary; `ellipsis=false` for <title> text. */
function clipWords(text: string, max: number, tidy = false, ellipsis = true): string {
  const cut = text.slice(0, ellipsis ? max - 1 : max);
  const sp = cut.lastIndexOf(" ");
  let out = sp > max * 0.5 ? cut.slice(0, sp) : cut;
  if (tidy) out = out.replace(/[.,;:،؛—–-]+$/, "");
  const trimmed = out.trim();
  return ellipsis ? `${trimmed}…` : trimmed;
}
