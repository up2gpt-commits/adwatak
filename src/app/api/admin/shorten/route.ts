import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { isAdminUser } from "@/lib/admin-auth";
import {
  absoluteShortUrl,
  createShortLink,
  deleteShortLink,
  isValidShortCode,
  listShortLinks,
  ShortLinkInputError,
} from "@/lib/short-links";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function deniedResponse(): Promise<NextResponse | null> {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "سجّل الدخول أولًا." }, { status: 401 });
  }
  if (!isAdminUser(session.user)) {
    return NextResponse.json({ error: "غير مصرح لك بهذا الإجراء." }, { status: 403 });
  }
  return null;
}

export async function GET() {
  const denied = await deniedResponse();
  if (denied) return denied;

  try {
    return NextResponse.json({ links: await listShortLinks() });
  } catch (error) {
    console.error("shorten list failed", error);
    return NextResponse.json({ error: "تعذر تحميل الروابط." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const denied = await deniedResponse();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 });
  }

  const payload = (body ?? {}) as { url?: unknown; title?: unknown };
  const url = typeof payload.url === "string" ? payload.url : "";
  const title = typeof payload.title === "string" ? payload.title : "";

  if (!url.trim()) {
    return NextResponse.json({ error: "أدخل رابطًا طويلًا أولًا." }, { status: 400 });
  }

  try {
    const link = await createShortLink({ url, titleOverride: title });
    const requestOrigin = new URL(request.url).origin;
    const isLocal =
      requestOrigin.startsWith("http://localhost") ||
      requestOrigin.startsWith("http://127.0.0.1");
    return NextResponse.json({
      link,
      shortUrl: isLocal ? `${requestOrigin}/s/${link.code}` : absoluteShortUrl(link.code),
    });
  } catch (error) {
    if (error instanceof ShortLinkInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("shorten create failed", error);
    return NextResponse.json({ error: "تعذر حفظ الرابط. حاول مرة أخرى." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const denied = await deniedResponse();
  if (denied) return denied;

  const code = new URL(request.url).searchParams.get("code") || "";
  if (!isValidShortCode(code)) {
    return NextResponse.json({ error: "كود غير صالح." }, { status: 400 });
  }

  try {
    const deleted = await deleteShortLink(code);
    if (!deleted) {
      return NextResponse.json({ error: "الرابط غير موجود." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("shorten delete failed", error);
    return NextResponse.json({ error: "تعذر حذف الرابط." }, { status: 500 });
  }
}
