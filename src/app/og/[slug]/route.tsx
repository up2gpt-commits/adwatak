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

  // Try static file first: public/og/{slug}.jpg
  const staticPath = path.join(process.cwd(), "public", "og", `${slug}.jpg`);
  if (fs.existsSync(staticPath)) {
    const buffer = fs.readFileSync(staticPath);
    return new NextResponse(buffer, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  // Fallback: redirect to generic OG image
  return NextResponse.redirect(new URL("/og/og-ar.png", _request.url));
}
