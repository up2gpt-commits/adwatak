"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ShortLink } from "@/lib/short-links-types";

const CANONICAL_ORIGIN = "https://adwatak.cloud";

function formatDate(value: string): string {
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      timeZone: "UTC",
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(value));
  } catch {
    return value.slice(0, 10);
  }
}

export default function ShortenerClient({
  initialLinks,
  loadError,
}: {
  initialLinks: ShortLink[];
  loadError: string;
}) {
  const [links, setLinks] = useState<ShortLink[]>(initialLinks);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<{ shortUrl: string; link: ShortLink } | null>(null);
  const [copied, setCopied] = useState("");
  const [deleting, setDeleting] = useState("");
  const [origin, setOrigin] = useState(CANONICAL_ORIGIN);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setLinks(initialLinks);
  }, [initialLinks]);

  const base = origin || CANONICAL_ORIGIN;

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        return;
      }
    }
    setCopied(text);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(""), 2000);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!url.trim() || busy) return;

    setBusy(true);
    setError("");
    setCreated(null);

    try {
      const response = await fetch("/api/admin/shorten", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: url.trim(), title: title.trim() || undefined }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        link?: ShortLink;
        shortUrl?: string;
      };
      if (!response.ok || !data.link) {
        throw new Error(typeof data.error === "string" ? data.error : "تعذر اختصار الرابط.");
      }

      const shortUrl =
        typeof data.shortUrl === "string" ? data.shortUrl : `${base}/s/${data.link.code}`;
      setLinks((current) => [data.link as ShortLink, ...current.filter((item) => item.code !== data.link?.code)]);
      setCreated({ shortUrl, link: data.link });
      setUrl("");
      setTitle("");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "تعذر اختصار الرابط.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(code: string) {
    if (!window.confirm(`حذف الرابط /s/${code}؟`)) return;
    setDeleting(code);
    setError("");

    try {
      const response = await fetch(`/api/admin/shorten?code=${encodeURIComponent(code)}`, {
        method: "DELETE",
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        throw new Error(typeof data.error === "string" ? data.error : "تعذر حذف الرابط.");
      }
      setLinks((current) => current.filter((item) => item.code !== code));
      if (created?.link.code === code) setCreated(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "تعذر حذف الرابط.");
    } finally {
      setDeleting("");
    }
  }

  return (
    <div className="space-y-6">
      {loadError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
          {loadError}
        </div>
      )}

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-gray-900">أنشئ رابطًا مختصرًا</h2>
        <p className="mt-1 text-sm leading-6 text-gray-500">
          الصق الرابط الطويل. هنقرأ عنوان الصفحة الأصلية وصورتها تلقائيًا لتظهر في المعاينة على واتساب وفيسبوك وتليجرام.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="long-url" className="mb-1.5 block text-sm font-bold text-gray-700">
              الرابط الطويل
            </label>
            <input
              id="long-url"
              type="text"
              inputMode="url"
              dir="ltr"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com/a-very-long-link"
              autoComplete="off"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-left text-sm text-gray-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              required
            />
          </div>

          <div>
            <label htmlFor="custom-title" className="mb-1.5 block text-sm font-bold text-gray-700">
              عنوان مخصص <span className="font-normal text-gray-400">(اختياري)</span>
            </label>
            <input
              id="custom-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="لو سيبته فاضي، هنجيب عنوان الصفحة تلقائيًا"
              autoComplete="off"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <button
            type="submit"
            disabled={busy || !url.trim()}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-300 sm:w-auto"
          >
            {busy ? "جاري الاختصار…" : "🔗 اختصار الرابط"}
          </button>
        </form>

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
            {error}
          </p>
        )}

        {created && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4" aria-live="polite">
            <p className="text-sm font-black text-emerald-900">تم إنشاء الرابط ✅</p>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                readOnly
                dir="ltr"
                value={created.shortUrl}
                aria-label="الرابط المختصر"
                className="min-w-0 flex-1 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-left text-sm font-semibold text-emerald-800"
              />
              <button
                type="button"
                onClick={() => copyText(created.shortUrl)}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-emerald-800"
              >
                {copied === created.shortUrl ? "تم النسخ" : "نسخ"}
              </button>
              <a
                href={created.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-emerald-300 bg-white px-4 py-2 text-center text-xs font-black text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                فتح
              </a>
            </div>
            <p className="mt-2 text-xs leading-5 text-emerald-800/80">
              عنوان المعاينة: <span className="font-bold">{created.link.title}</span>
            </p>
          </div>
        )}

        <div className="mt-5 rounded-xl bg-gray-50 px-4 py-3 text-xs leading-6 text-gray-500">
          الرابط المختصر بيحوّل للصفحة الأصلية فورًا. المعاينة على واتساب/فيسبوك بتستخدم عنوان الصفحة الأصلية، والرابط المختصر نفسه <span className="font-bold">noindex</span> ومش بيظهر في نتائج البحث.
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-gray-900">الروابط المختصرة</h2>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-600">
            {links.length}
          </span>
        </div>

        {links.length === 0 ? (
          <p className="mt-5 rounded-xl bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">
            لا توجد روابط مختصرة بعد.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-gray-100">
            {links.map((link) => {
              const shortUrl = `${base}/s/${link.code}`;
              return (
                <li key={link.code} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={shortUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          className="font-mono text-sm font-black text-emerald-700 hover:underline"
                        >
                          /s/{link.code}
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText(shortUrl)}
                          className="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 transition-colors hover:bg-emerald-100"
                        >
                          {copied === shortUrl ? "تم النسخ" : "نسخ"}
                        </button>
                      </div>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block truncate text-sm font-bold text-gray-900 hover:text-emerald-700"
                      >
                        {link.title}
                      </a>
                      <p dir="ltr" className="mt-1 truncate text-xs text-gray-500">
                        {link.url}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-gray-400">{formatDate(link.createdAt)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(link.code)}
                      disabled={deleting === link.code}
                      className="shrink-0 self-start rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                    >
                      {deleting === link.code ? "جاري الحذف…" : "حذف"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
