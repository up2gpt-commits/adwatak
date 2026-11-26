import type { Metadata } from "next";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { isAdminUser } from "@/lib/admin-auth";
import { listShortLinks } from "@/lib/short-links";
import type { ShortLink } from "@/lib/short-links-types";
import ShortenerClient from "./ShortenerClient";

export const metadata: Metadata = {
  title: "اختصار الروابط — أدواتك",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ShortenerPage() {
  const session = await auth();
  if (!session) redirect("/auth/signin?callbackUrl=/admin/shortener");
  if (!isAdminUser(session.user)) redirect("/");

  let links: ShortLink[] = [];
  let loadError = "";
  try {
    links = await listShortLinks();
  } catch (error) {
    console.error("shortener page load failed", error);
    loadError = "تعذر تحميل الروابط. تأكد من إعداد التخزين ثم أعد المحاولة.";
  }

  return (
    <div dir="rtl" className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">🔗 اختصار الروابط</h1>
          <p className="mt-1 text-sm text-gray-500">
            اختصر روابطك الطويلة على <span dir="ltr" className="font-semibold">adwatak.cloud/s/</span> — والمعاينة هتظهر بعنوان الصفحة الأصلية.
          </p>
        </div>
        <a
          href="/admin"
          className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-50"
        >
          ← لوحة التحكم
        </a>
      </div>

      <ShortenerClient initialLinks={links} loadError={loadError} />
    </div>
  );
}
