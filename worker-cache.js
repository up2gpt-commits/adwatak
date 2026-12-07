// Edge HTML cache for Worker-rendered pages.
// Cloudflare does not edge-cache responses produced by a Worker on a custom
// domain, so pages are cached here with the Cache API instead.
import openNextWorker from "./.open-next/worker.js";

const CACHE = caches.default;
const TTL_SECONDS = 86400;
const LATEST_ANALYSIS_TTL_SECONDS = 60;
const ANALYSIS_TTL_SECONDS = 300;

const BYPASS_PREFIXES = ["/api/", "/admin", "/_next/", "/s/", "/cdn-cgi/"];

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
    if (!isCacheable(request)) {
      return openNextWorker.fetch(request, env, ctx);
    }

    // Version the key by deployment so a new deploy never serves stale HTML.
    const keyUrl = new URL(request.url);
    keyUrl.searchParams.set("__v", (env.CF_VERSION_METADATA && env.CF_VERSION_METADATA.id) || "0");
    const cacheKey = new Request(keyUrl.toString(), { method: "GET" });

    try {
      const cached = await CACHE.match(cacheKey);
      if (cached) {
        const hit = new Response(cached.body, cached);
        hit.headers.set("x-edge-cache", "HIT");
        return hit;
      }
    } catch (e) {
      // cache unavailable: fall through to origin
    }

    const res = await openNextWorker.fetch(request, env, ctx);

    const type = res.headers.get("content-type") || "";
    if (res.status === 200 && type.includes("text/html")) {
      const body = await res.arrayBuffer();
      const headers = new Headers(res.headers);
      headers.set(
        "cache-control",
        `public, s-maxage=${ttlFor(new URL(request.url).pathname)}`
      );
      headers.delete("vary");
      headers.delete("set-cookie");
      headers.set("x-edge-cache", "MISS");
      const storable = new Response(body, { status: 200, statusText: res.statusText, headers });
      ctx.waitUntil(CACHE.put(cacheKey, storable.clone()).catch(() => {}));
      return storable;
    }

    const out = new Response(res.body, res);
    out.headers.set("x-edge-cache", "BYPASS");
    return out;
  },
};
