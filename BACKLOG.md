# Backlog — adwatak.cloud

_Last updated: 2026-11-03_

## Closed

- **Locale retirement** — `/id`, `/tr`, `/fr` permanently 301 to `/en`; sitemap reduced
  738 → 319; hreflang is `ar + en` only; retired source trees kept for rollback.
- **x-default** — English URL site-wide, consistently in HTML and sitemap.
- **Sitemap dates** — real per-post dates only; no build-time `new Date()`; non-blog
  entries carry no `lastModified`.
- **OG images** — `X-Robots-Tag: noindex` on `/og/*` and `/en/og/*`; verified live, cache
  HIT preserved.
- **HTML caching investigation — CLOSED, negative result.** `next.config` header routes
  and middleware response headers both lose to Next's dynamic
  `getCacheControlHeader({ revalidate: 0 })` on Vercel. Proven twice, with
  `X-Robots-Tag` as the control (it applies because it does not conflict). **Do not
  attempt a third layer.**

## Deferred — Option A: split the root layout so HTML can be static

**Status: DEFERRED — not blocked.** Re-open only when one of these is true:

1. Traffic is high enough that function invocations or TTFB show up in **CrUX / GSC Core
   Web Vitals**; or
2. Someone is **already restructuring the root layout** for another reason, making the
   split a marginal cost rather than its own project.

**Why deferred:** `no-store` is not a ranking factor. The cost is crawl budget and TTFB,
and at 319 URLs that is negligible. Option A rewrites the file that owns `<html>`, fonts,
GTM/GA, `metadataBase` and structured data for both locales — the highest-regression-risk
file in the app — while the real bottleneck is content depth and indexing.

**Target if done:** routes marked `○`, response `cache-control: public, max-age=0,
must-revalidate`, `x-vercel-cache: HIT`; ISR via `export const revalidate` if wanted.

**Sketch:** move `src/app/en/**` → `src/app/(en)/**`; delete `src/app/layout.tsx`; give
`(ar)` and `(en)` their own root layouts with constant `<html lang dir>`; extract the
shared head into one component; remove `headers()`/`cookies()` and `DynamicHtmlLang`;
stop setting `lang`/`x-locale` in the proxy.

## Open — content & monitoring

- **Tools hub page** — `/tools` and `/en/tools` currently 308 to the locale root; no index
  page exists. Owner is scoping this as a separate task.
- **`/id/tools/timer`** — still → `/en`; align to `/en/tools/stopwatch` on the next
  `next.config.ts` touch.
- **7 Arabic-only posts** — no English twin; x-default stays Arabic for them. Translate,
  pair with the 7 English topic-twins, or leave.
- **Retired source trees** — `src/app/{tr,fr,id}` can be deleted after the GSC monitoring
  window.
- **GSC monitoring (2–4 weeks)** — “Page with redirect” toward ~419, zero new 404s under
  retired prefixes, sitemap = 319, no hreflang conflicts.
- **Content refresh** — `best-free-arabic-tools-2026` (AR + EN): title says 80+, body says
  40+, site ships 91. Refresh is separately scoped; do not bump its date for freshness.
- **Dead data** — `src/lib/blog-tr.ts:2815` has the literal string `"todayEnStr()"` as a
  date. Retired tree, unreachable; fix only if revived.
