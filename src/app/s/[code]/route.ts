import { NextRequest } from "next/server";
import { absoluteShortUrl, escapeHtml, findShortLink, isValidShortCode } from "@/lib/short-links";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NOINDEX = "noindex, nofollow";

function htmlResponse(html: string, status: number, cache: boolean) {
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": NOINDEX,
      "cache-control": cache
        ? "public, s-maxage=60, stale-while-revalidate=300"
        : "no-store",
    },
  });
}

function notFoundPage() {
  return htmlResponse(
    `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>الرابط غير موجود — أدواتك</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #FBF7EE; color: #083B2E; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { width: min(92vw, 430px); padding: 32px 24px; text-align: center; background: #fff; border: 1px solid rgba(12,90,70,.12); border-radius: 24px; box-shadow: 0 18px 50px rgba(8,59,46,.12); }
  h1 { margin: 14px 0 8px; font-size: 22px; }
  p { margin: 0 0 20px; color: #5E6B66; font-size: 14px; line-height: 1.8; }
  a { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; padding: 10px 18px; border-radius: 12px; background: #0C5A46; color: #fff; text-decoration: none; font-weight: 800; font-size: 14px; }
  .icon { font-size: 42px; }
</style>
</head>
<body>
<main>
  <div class="icon" aria-hidden="true">🔗</div>
  <h1>الرابط غير موجود</h1>
  <p>قد يكون الرابط المختصر غير صحيح أو تم حذفه.</p>
  <a href="https://adwatak.cloud">العودة إلى أدواتك</a>
</main>
</body>
</html>`,
    404,
    false
  );
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  if (!isValidShortCode(code)) return notFoundPage();

  const link = await findShortLink(code);
  if (!link) return notFoundPage();

  let destination: URL;
  try {
    destination = new URL(link.url);
    if (destination.protocol !== "http:" && destination.protocol !== "https:") {
      return notFoundPage();
    }
  } catch {
    return notFoundPage();
  }

  const isLocal =
    request.nextUrl.hostname === "localhost" || request.nextUrl.hostname === "127.0.0.1";
  const shortUrl = isLocal ? new URL(`/s/${code}`, request.url).toString() : absoluteShortUrl(code);
  const destinationUrl = destination.toString();
  const siteName =
    link.siteName || destination.hostname.replace(/^www\./, "");
  const title = link.title || siteName;
  const description =
    link.description || `افتح ${siteName} من خلال أدواتك.`;
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const safeSiteName = escapeHtml(siteName);
  const safeDestination = escapeHtml(destinationUrl);
  const safeShortUrl = escapeHtml(shortUrl);
  const jsDestination = JSON.stringify(destinationUrl)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  const image =
    link.image && /^https?:\/\//i.test(link.image)
      ? escapeHtml(link.image)
      : "";

  const imageTags = image
    ? `<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${safeTitle}">
<meta name="twitter:image" content="${image}">`
    : "";

  return htmlResponse(
    `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle}</title>
<meta name="description" content="${safeDescription}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${safeDestination}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${safeSiteName}">
<meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDescription}">
<meta property="og:url" content="${safeShortUrl}">
${imageTags}
<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">
<meta name="twitter:title" content="${safeTitle}">
<meta name="twitter:description" content="${safeDescription}">
<meta http-equiv="refresh" content="0;url=${safeDestination}">
<script>location.replace(${jsDestination});</script>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #FBF7EE; color: #083B2E; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { width: min(92vw, 430px); padding: 30px 24px; text-align: center; background: #fff; border: 1px solid rgba(12,90,70,.12); border-radius: 24px; box-shadow: 0 18px 50px rgba(8,59,46,.12); }
  .spinner { width: 34px; height: 34px; margin: 0 auto 16px; border: 3px solid rgba(12,90,70,.15); border-top-color: #0C5A46; border-radius: 50%; animation: spin .7s linear infinite; }
  h1 { margin: 0 0 6px; font-size: 18px; }
  p { margin: 0 0 16px; color: #5E6B66; font-size: 13px; line-height: 1.7; }
  a { color: #0C5A46; font-size: 12px; font-weight: 800; text-underline-offset: 4px; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .spinner { animation: none; } }
</style>
</head>
<body>
<main>
  <div class="spinner" aria-hidden="true"></div>
  <h1>${safeTitle}</h1>
  <p>جاري تحويلك إلى الصفحة الأصلية…</p>
  <a href="${safeDestination}" rel="nofollow">اضغط هنا إذا لم يتم التحويل</a>
</main>
</body>
</html>`,
    200,
    true
  );
}
