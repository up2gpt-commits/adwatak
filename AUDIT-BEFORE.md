# AUDIT-BEFORE — adwatak.cloud (live crawl, pre-fix)

Full live crawl of the production sitemap: **738 URLs**.
Runnable probe: `python3 scripts/seo_audit_full.py --out /tmp/audit_full.json`
(scripts strip `<script>`/`<style>` and slice `<body>` before counting words/H1/H2 — raw curl returns the RSC flight payload).

## What was already healthy
- **All 738 URLs returned HTTP 200.** No 404/5xx in the sitemap.
- Canonical is self-referential on every page; `hreflang` is complete (ar/en/tr/id/fr + `x-default`).
- `<html lang>` correct per locale.
- Exactly one `<h1>` per page on every URL.
- `noindex` absent, no `X-Robots-Tag` headers.
- `ads.txt` present (`pub-0124489588683535`), AdSense loader + GA in `src/app/layout.tsx`.
- Privacy/contact/terms/about pages exist in all 5 locales.

## Defects found (before)

| # | Defect | Extent | Evidence |
|---|--------|--------|----------|
| 1 | **Fabricated `aggregateRating` (4.8 / 87 votes)** baked into every tool page — structured-data spam, explicitly forbidden by the project invariants | ~455 tool pages (+2 nodes each) | `src/app/components/StructuredData.tsx:105` (`toolSchema`), `src/app/lib/tool-metadata.ts:1929` (`generateToolSchemas`) |
| 2 | **Titles longer than 60 chars** (root layout appends `— أدواتك`, so page titles must be ≤50) | 48 URLs | live crawl `title_len > 60` |
| 3 | **Meta descriptions shorter than 120 chars** | **292 URLs** | live crawl `desc_len < 120` |
| 4 | **Thin pages (< 400 words)** | 69 URLs (`thin<400`) | live crawl `words < 400` — incl. 24 tool pages and the `keyword-research` AR page at **171 words** |
| 5 | **AR `keyword-research` renders no SEO content at all** — `seoContent` defined but never rendered, no FAQ | 1 page (171 words) | `src/app/(ar)/tools/keyword-research/Client.tsx` (no `SEOContent`/`FAQSection`) |
| 6 | **Non-AR tool pages lack deep H2 content** — the `src/app/lib/tool-seo/*.ts` registry is Arabic-only, so tr/en/id/fr pages fall back to short content | 23 locale/page pairs | live crawl + registry inspection |
| 7 | **Category pages missing `FAQPage` schema** | 35 category pages | live crawl `has_faq_schema=false`; AR had visible FAQs but no JSON-LD, non-AR had neither |
| 8 | **AR OG image route broken** — 307 redirect to `http://localhost:3000/og/og-ar.png` | all AR shares | `curl -D- /og/gold-calculator` |
| 9 | **3 blog posts had English body text under Indonesian/Turkish URLs** (one leaked a prompt fragment `We are asked: "Translate this HTML to Turkish..."`) | 3 posts | `blog-id.ts`, `blog-tr.ts` |
| 10 | **Blog metadata leaking English into FR/ID** (duplicate titles/excerpts) | 9 title/excerpt fields | `blog-fr.ts`, `blog-id.ts` |

## Baseline numbers (crawl #1, 738 URLs)
```
non200=0   thin<400=69   title>60=48   desc<120=292   h1!=1=0   FAQ_schema=666   ld_errors=0
```
