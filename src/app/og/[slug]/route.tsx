import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  // Try a per-slug static image first: public/og/{slug}.jpg or public/og/{slug}-ar.jpg
  for (const candidate of [`${slug}-ar.jpg`, `${slug}.jpg`]) {
    const staticPath = path.join(process.cwd(), "public", "og", candidate);
    if (fs.existsSync(staticPath)) {
      const buffer = fs.readFileSync(staticPath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }
  }

  // Fallback: serve the generic Arabic OG image directly as bytes.
  // NOTE: never redirect from a force-static route — `request.url` resolves to the
  // build-time origin (http://localhost:3000) and leaks it into production.
  const fallbackPath = path.join(process.cwd(), "public", "og-ar.png");
  const fallback = fs.readFileSync(fallbackPath);
  return new NextResponse(fallback, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
