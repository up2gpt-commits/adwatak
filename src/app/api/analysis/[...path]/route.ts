import type { NextRequest } from "next/server";

const ANALYSIS_API_BASE_URL =
  process.env.ANALYSIS_API_BASE_URL ??
  "https://adwatak-analysis.adwatak.workers.dev";

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,OPTIONS",
  "access-control-allow-headers": "if-none-match,content-type",
  "access-control-max-age": "86400",
};

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(
  request: NextRequest,
  context: RouteContext
): Promise<Response> {
  const { path } = await context.params;
  if (!path?.length) {
    return Response.json(
      { error: { code: "NOT_FOUND", message: "المسار غير موجود." } },
      { status: 404, headers: CORS_HEADERS }
    );
  }

  const target = new URL(
    `/api/analysis/${path.map(encodeURIComponent).join("/")}`,
    ANALYSIS_API_BASE_URL
  );
  target.search = new URL(request.url).search;

  const headers = new Headers({ accept: "application/json" });
  const ifNoneMatch = request.headers.get("if-none-match");
  // Next.js may expose the upstream ETag as a weak validator (W/"..."),
  // while the worker compares the exact strong ETag. Normalize before proxying.
  if (ifNoneMatch) headers.set("if-none-match", ifNoneMatch.replace(/^W\//, ""));

  try {
    const upstream = await fetch(target, {
      headers,
      cache: "no-store",
    });

    const responseHeaders = new Headers(CORS_HEADERS);
    for (const key of [
      "content-type",
      "cache-control",
      "etag",
      "access-control-allow-origin",
    ]) {
      const value = upstream.headers.get(key);
      if (value) responseHeaders.set(key, value);
    }

    return new Response(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Analysis API proxy failed", error);
    return Response.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "تعذّر الوصول إلى خدمة التحليل حاليًا.",
        },
      },
      { status: 502, headers: CORS_HEADERS }
    );
  }
}
