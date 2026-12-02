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
2. **Deploy only to Cloudflare Workers** — the site runs on the worker `adwatak` via the OpenNext adapter
   (`server: cloudflare` on the live domain). `git push` is broken (401), and the Vercel path is **legacy**.

   ```bash
   cd /home/ops123/adwatak
   npx tsc --noEmit
   npx next build                      # or let the adapter build it (it runs next build itself)
   npx opennextjs-cloudflare build     # → "Worker saved in .open-next/worker.js"
   npx wrangler deploy --config wrangler.prod.jsonc
   ```

   - `wrangler.prod.jsonc` is the **production** config: `main` = `./worker-cache.js` (the Cache-API HTML
     wrapper), custom-domain routes for `adwatak.cloud` + `www`, `version_metadata` binding, source maps off.
   - `wrangler.jsonc` (default) points at `.open-next/worker.js` and carries **no** custom-domain route.
     Deploying with it silently drops the edge-cache wrapper.
   - `npm run deploy:cf` = `opennextjs-cloudflare build && opennextjs-cloudflare deploy` → uses the default
     config, so it ships the **unwrapped** worker. Use it only for a `*.workers.dev` preview, not production.
   - Adapter deploy alone dies with `Could not find compiled Open Next config` when `.open-next/` is missing:
     always `build && deploy`.
   - Legacy fallback (only if Cloudflare itself is down): `python3 scripts/vdeploy.py` → Vercel.
     `--skip-build` only if `npx next build` already succeeded in the same session.

## Required workflow for ANY change

```bash
cd /home/ops123/adwatak
git add -A && git commit -m "backup: <what>"      # restore point BEFORE any edit batch
npx tsc --noEmit                                   # type gate
npx next build                                     # build gate (dev server is NOT proof)
git add -A && git commit -m "<change>"
npx opennextjs-cloudflare build && npx wrangler deploy --config wrangler.prod.jsonc   # publish
curl -sL https://adwatak.cloud/<url> | ...          # verify on the LIVE domain
```
Never report a fix as done without a live `curl` that proves it. Never claim a deploy succeeded without the
wrangler output line (`Uploaded adwatak` / `Deployed adwatak triggers`).

Verify which worker is actually live, not just that HTML came back:

```bash
curl -s -D - -o /dev/null https://adwatak.cloud/tools | grep -i 'x-opennext\|x-edge-cache'
# x-opennext: 1            → the OpenNext worker is serving
# x-edge-cache: HIT|BYPASS → worker-cache.js is deployed (production config)
# no x-edge-cache          → you deployed with wrangler.jsonc: the cache wrapper is missing
```

`HEAD` requests answer `503` on this zone; always probe with `GET`.

## Hosting, caching and the "sometimes 503" behaviour

- Live host: Cloudflare Workers, worker `adwatak`, custom domains `adwatak.cloud` + `www.adwatak.cloud`
  (routes live in `wrangler.prod.jsonc`). Vercel still exists as a legacy fallback only.
- Free-plan Workers allow ~10 ms CPU per request. A cold, uncached HTML render exceeds it and the visitor
  gets a bare `503` — measured 2026-12-02 as roughly 1 failure in 6 requests, including `/` and `/en`.
  That is **the platform ceiling, not a code bug**: re-request a failing URL serially before calling a page broken.
- Fix path is the edge-cache wrapper (`worker-cache.js`): Cache API storage, `TTL_SECONDS = 86400`, keyed by
  `CF_VERSION_METADATA.id` so a new deploy starts from an empty cache. It only takes effect when deployed
  with `wrangler.prod.jsonc`.
- HTML `cache-control` is a long `s-maxage`, but a Worker response on a custom domain is **not** edge-cached
  by Cloudflare's HTTP cache — hence the Cache API wrapper. Cache Rules cannot fix Worker HTML here.
- A new deploy does not change visitor-visible HTML until the versioned cache is refilled; prewarm with serial
  requests after deploying (one prewarm at a time — overlapping runs produce their own `503`s).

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

Load `seo-audit-repair` (the full SEO/AdSense repair playbook + scripts), `adwatak-tools` (site structure, deployment,
content pipelines) and `nextjs-cloudflare-workers-migration` (Workers limits, the edge-cache wrapper, the 503 triage)
before starting. They encode the exact commands and the pitfalls that already cost hours.
