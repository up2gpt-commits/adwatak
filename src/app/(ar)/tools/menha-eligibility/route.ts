import content from "./menha.json";

export const dynamic = "force-static";

export function GET() {
  return new Response(content.html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
