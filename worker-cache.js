// Edge HTML cache for Worker-rendered pages.
// Cloudflare does not edge-cache responses produced by a Worker on a custom
// domain, so pages are cached here with the Cache API instead.
import openNextWorker from "./.open-next/worker.js";

const CACHE = caches.default;
const TTL_SECONDS = 86400;
const LATEST_ANALYSIS_TTL_SECONDS = 60;
const ANALYSIS_TTL_SECONDS = 300;

const BYPASS_PREFIXES = ["/api/", "/admin", "/_next/", "/s/", "/cdn-cgi/"];

// Permanently removed blog articles (Dec 2026 SEO cleanup) → 410 Gone.
// Keep in sync with src/lib/blog-retired.ts (GONE_*_BLOG_SLUGS).
const GONE_BLOG_PATHS = new Set([
  "/blog/best-color-palette-generator-web-design",
  "/blog/best-time-management-techniques-2026",
  "/blog/password-security-guide-2026",
  "/blog/pdf-to-jpg-guide-2026",
  "/blog/protect-your-privacy-online-2026",
  "/blog/smart-money-moves-2026-personal-finance-guide",
  "/blog/temperature-converter-guide-2026",
  "/blog/two-factor-authentication-guide-2026",
  "/blog/word-to-pdf-guide-2026",
  "/blog/youtube-thumbnail-downloader-guide",
  "/blog/zakat-on-cryptocurrency-digital-assets-2026",
  "/blog/zakat-on-real-estate-rental-income-2026",
  "/en/blog/barcode-qr-guide-business",
  "/en/blog/best-color-palette-generator-web-design",
  "/en/blog/best-free-arabic-online-tools-guide-2026",
  "/en/blog/best-free-arabic-tools-2026",
  "/en/blog/boost-productivity-free-online-tools-2026",
  "/en/blog/currency-converter-guide-2026",
  "/en/blog/hijri-calendar-converter-guide-2026",
  "/en/blog/pregnancy-due-date-calculator-guide-2026",
  "/en/blog/protect-your-privacy-online-2026",
  "/en/blog/remove-image-background-online-free-guide",
  "/en/blog/smart-money-moves-2026-personal-finance-guide",
  "/en/blog/temperature-converter-guide-2026",
  "/en/blog/two-factor-authentication-guide-2026",
  "/en/blog/vat-calculator-saudi-guide-2026",
  "/en/blog/zakat-money-calculator-2026",
  "/en/blog/zakat-monthly-salary-guide-2026",
  "/en/blog/zakat-on-cryptocurrency-digital-assets-2026",
  "/en/blog/zakat-on-real-estate-rental-income-2026",
]);

function isGonePath(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (GONE_BLOG_PATHS.has(clean)) return true;
  // Old retired-locale blog URLs have no live equivalent.
  return /^\/(fr|id|tr)\/blog(\/|$)/.test(clean);
}

const CANONICAL_HOST = "adwatak.cloud";

// One permanent 301 for every non-canonical URL:
//   https://www.adwatak.cloud/x  -> https://adwatak.cloud/x
//   http://adwatak.cloud/x       -> https://adwatak.cloud/x
//   http://www.adwatak.cloud/x   -> https://adwatak.cloud/x
// Path and query string are preserved. Other hosts (e.g. workers.dev previews)
// are left untouched.
function canonicalRedirect(request) {
  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const isWww = host === `www.${CANONICAL_HOST}`;
  const isPlainHttpApex = url.protocol === "http:" && host === CANONICAL_HOST;
  if (!isWww && !isPlainHttpApex) return null;

  const target = `https://${CANONICAL_HOST}${url.pathname}${url.search}`;
  return new Response(null, {
    status: 301,
    headers: {
      location: target,
      "cache-control": "public, max-age=3600",
    },
  });
}

function goneResponse() {
  return new Response(
    '<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>410 Gone</title></head><body><h1>410 Gone</h1><p>This page has been permanently removed.</p></body></html>',
    {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, s-maxage=86400",
        "x-edge-cache": "BYPASS",
      },
    },
  );
}

function ttlFor(pathname) {
  if (pathname === "/analysis") return LATEST_ANALYSIS_TTL_SECONDS;
  if (pathname.startsWith("/analysis/")) return ANALYSIS_TTL_SECONDS;
  if (pathname === "/en/analysis") return LATEST_ANALYSIS_TTL_SECONDS;
  if (pathname.startsWith("/en/analysis/")) return ANALYSIS_TTL_SECONDS;
  // Daily pages: match each page's ISR window so the edge copy never outlives
  // the data it shows. Gold and prayer refresh every 15 minutes; the Hijri
  // date is cheap to render and must flip right after midnight.
  if (pathname === "/gold-price" || pathname.startsWith("/gold-price/")) return 900;
  if (pathname === "/hijri-date" || pathname.startsWith("/hijri-date/")) return 300;
  if (pathname === "/prayer-times" || pathname.startsWith("/prayer-times/")) return 900;
  if (
    pathname === "/tools/egyptian-audio-stickers" ||
    pathname === "/en/tools/egyptian-audio-stickers"
  ) {
    // Matches the page's ISR window, so catalog title/tag updates are visible.
    return 3600;
  }
  return TTL_SECONDS;
}

function isCacheable(request) {
  if (request.method !== "GET") return false;
  const url = new URL(request.url);
  for (const p of BYPASS_PREFIXES) {
    if (url.pathname.startsWith(p)) return false;
  }
  if (url.searchParams.has("_rsc")) return false;
  const cookie = request.headers.get("cookie") || "";
  if (/authjs|next-auth|session|admin/i.test(cookie)) return false;
  const auth = request.headers.get("authorization");
  if (auth) return false;
  const prefetch = request.headers.get("next-router-prefetch") || request.headers.get("purpose") || "";
  if (prefetch && prefetch !== "") return false;
  return true;
}

export default {
  async fetch(request, env, ctx) {
    const canonical = canonicalRedirect(request);
    if (canonical) return canonical;

    if (isGonePath(new URL(request.url).pathname)) return goneResponse();

    // HEAD is answered from the same cached HTML that GET uses, so the
    // Content-Length it reports always equals the bytes GET returns.
    const isHead = request.method === "HEAD";
    const effective = isHead
      ? new Request(request.url, { method: "GET", headers: request.headers })
      : request;

    if (!isCacheable(effective)) {
      return openNextWorker.fetch(request, env, ctx);
    }

    // Version the key by deployment so a new deploy never serves stale HTML.
    const keyUrl = new URL(effective.url);
    keyUrl.searchParams.set("__v", (env.CF_VERSION_METADATA && env.CF_VERSION_METADATA.id) || "0");
    const cacheKey = new Request(keyUrl.toString(), { method: "GET" });

    try {
      const cached = await CACHE.match(cacheKey);
      if (cached) {
        // Never hand Cache API's stream straight to the client: read the full
        // cached body first, verify it matches the stored length, then serve
        // a fresh in-memory Response. A truncated cache entry is discarded
        // and re-rendered instead of being sent with a mismatched length.
        try {
          const body = await cached.arrayBuffer();
          const headers = new Headers(cached.headers);
          const declared = headers.get("content-length");
          const encoded = headers.has("content-encoding");
          if (!encoded && declared !== null && Number(declared) !== body.byteLength) {
            await CACHE.delete(cacheKey).catch(() => {});
          } else {
            headers.set("content-length", String(body.byteLength));
            headers.set("x-edge-cache", "HIT");
            return new Response(isHead ? null : body, {
              status: cached.status,
              statusText: cached.statusText,
              headers,
            });
          }
        } catch {
          // Unreadable cached stream: drop it and fall through to origin.
          await CACHE.delete(cacheKey).catch(() => {});
        }
      }
    } catch (e) {
      // cache unavailable: fall through to origin
    }

    const res = await openNextWorker.fetch(effective, env, ctx);

    const type = res.headers.get("content-type") || "";
    if (res.status === 200 && type.includes("text/html")) {
      // Buffer the HTML fully before responding. The client body and the
      // cached body are separate ArrayBuffer copies: no tee/clone, no
      // pass-through stream, so the response can never be cut short by an
      // async cache.put or by the OpenNext stream closing early.
      const body = await res.arrayBuffer();
      const headers = new Headers(res.headers);
      headers.delete("content-encoding");
      headers.delete("transfer-encoding");
      headers.set("content-length", String(body.byteLength));
      headers.set(
        "cache-control",
        `public, s-maxage=${ttlFor(new URL(effective.url).pathname)}`
      );
      headers.delete("vary");
      headers.delete("set-cookie");
      headers.set("x-edge-cache", "MISS");
      const cacheBody = body.slice(0);
      const cacheHeaders = new Headers(headers);
      ctx.waitUntil(
        CACHE.put(
          cacheKey,
          new Response(cacheBody, { status: 200, statusText: res.statusText, headers: cacheHeaders })
        ).catch(() => {})
      );
      if (isHead) return new Response(null, { status: 200, statusText: res.statusText, headers });
      return new Response(body, { status: 200, statusText: res.statusText, headers });
    }

    if (isHead) {
      return new Response(null, { status: res.status, statusText: res.statusText, headers: res.headers });
    }
    const out = new Response(res.body, res);
    out.headers.set("x-edge-cache", "BYPASS");
    return out;
  },
};
