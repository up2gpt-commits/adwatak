<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# adwatak.cloud — project rules (READ FIRST)

Live production site: **https://adwatak.cloud** — a bilingual Next.js tool platform (Arabic = default locale at `/`,
then `/en`), ~90 tools, ~330 sitemap URLs. Brand name in copy is **«أدواتك»** (Arabic) / **Adawatak**.

> **Retired locales (2026-11): `/tr`, `/fr`, `/id`.** They are no longer active locales. Every URL under those
> prefixes returns a permanent **301 to the matching `/en/...` URL** (see `next.config.ts`). The sitemap and all
> hreflang sets list **only `ar` + `en`**. The `src/app/{tr,fr,id}` trees are kept only as a rollback window — do not
> add content, routes or metadata there, and do not remove the redirects. In `src/proxy.ts` the retired codes are
> gone from `LOCALES`, and every `COUNTRY_LOCALE` entry that used to point at one of them now maps to `"en"`
> (see non-negotiable #1).

## Non-negotiables

1. **Never change the locale-detection LOGIC in `src/proxy.ts`** — `detectFromAcceptLanguage`, `detectFromGeo`, the
   entry-page condition, and cookie handling. It is load-bearing for routing/hreflang. Everything else is fair game.
   **`LOCALES` membership and `COUNTRY_LOCALE` values are DATA, not logic**, and may be updated when a locale is
   retired. **Change the two together:** `detectFromAcceptLanguage` matches against `LOCALES`, and `detectFromGeo`
   reads `COUNTRY_LOCALE` — leaving either stale can still emit a retired code. That exact mismatch is why a
   Turkish visitor kept landing on `/tr` after retirement.
2. **Deploy only with `python3 scripts/vdeploy.py`** (build + prod deploy from the working tree). `git push` is broken (401).
   Use `python3 scripts/vdeploy.py --skip-build` only if `npx next build` already succeeded in this same session.

## Required workflow for ANY change

```bash
cd /home/ops123/adwatak
git add -A && git commit -m "backup: <what>"      # restore point BEFORE any edit batch
npx tsc --noEmit                                   # type gate
npx next build                                     # build gate (dev server is NOT proof)
git add -A && git commit -m "<change>"
python3 scripts/vdeploy.py                          # publish
curl -sL https://adwatak.cloud/<url> | ...          # verify on the LIVE domain
```
Never report a fix as done without a live `curl` that proves it. Never claim a deploy succeeded without the Vercel output line.

## Measuring — crawl the live site, never guess from source

Runnable probes already in the repo:
`python3 scripts/seo_audit_full.py` (sitemap → `/tmp/audit_full.json`) · `python3 scripts/seo_hreflang_check.py` ·
`python3 scripts/seo_keyword_coverage.py` · `python3 scripts/summarise_audit.py`.

Rules learned the hard way:
- **Strip `<script>` and slice `<body>` before counting H1/H2/words** — raw curl returns the RSC flight payload too.
- A defect repeating across *N tool slugs × every active locale* is a **template bug** in `Client.tsx`, not a translation bug.
- A number confined to a single page type is suspect — re-measure before building work on it.
- `grep "hreflang"` finds nothing: Next.js emits `hrefLang` (capital L). Use `grep -i`.
- A stale `next-server` serves the old build and looks exactly like a failed fix: `pkill -f next-server; rm -rf .next`.

## Content / SEO invariants

- Titles: the root layout appends `" — أدواتك"`, so keep page titles ≤ 50 chars. Never repeat the brand inside a title.
- Meta descriptions: 145–160 chars, front-load the real search query. Cut at a word boundary, never mid-word.
- **Do NOT emit fabricated `aggregateRating`** (fixed 4.8/87 with no real review system) — that is structured-data spam.
  If it exists and cannot be backed by real ratings, remove it.
- FAQ answers must be **visible in the DOM** before they go into `FAQPage` schema. A collapsed accordion hides them from crawlers.
- SEO content registry lives in `src/app/lib/tool-seo/`; **never import it from an `runtime = "edge"` route** (1 MB Edge limit).
- Locale-less `/blog/<slug>` IS the Arabic route. Check `grep 'slug: "<slug>"' src/lib/blog.ts` before adding any `/blog/*` redirect.
- Blog bodies: prefer the `src/lib/blog-extra.ts` sidecar merged at render time over text-surgery inside the 400–800 KB `blog*.ts` files.

## Skills

Load `seo-audit-repair` (the full SEO/AdSense repair playbook + scripts) and `adwatak-tools` (site structure, deployment,
content pipelines) before starting. They encode the exact commands and the pitfalls that already cost hours.
