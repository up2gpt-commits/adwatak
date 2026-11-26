"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";

export default function SignOutPage() {
  const [busy, setBusy] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4" dir="rtl">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-sm">
        <div className="mb-4 text-4xl" aria-hidden="true">👋</div>
        <h1 className="text-2xl font-bold text-gray-900">تسجيل الخروج</h1>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          هل تريد الخروج من لوحة التحكم؟
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            void signOut({ callbackUrl: "/" });
          }}
          className="mt-6 w-full rounded-xl bg-black px-4 py-3 font-bold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {busy ? "جاري الخروج…" : "تسجيل الخروج"}
        </button>
        <a
          href="/admin"
          className="mt-4 inline-block text-sm font-semibold text-gray-500 underline decoration-gray-300 underline-offset-4 hover:text-gray-800"
        >
          رجوع إلى لوحة التحكم
        </a>
      </div>
    </div>
  );
}
