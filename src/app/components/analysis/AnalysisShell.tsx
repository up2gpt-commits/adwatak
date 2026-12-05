import Link from "next/link";
import type { ReactNode } from "react";
import { APP_DOWNLOAD_URL, APP_IS_LIVE, PHASE1_SAMPLE_DATA } from "./config";
import { ButtonLink, DownloadIcon, cx } from "./ui";

type ActiveNav = "latest" | "archive";

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "rounded-full px-3 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]",
        active
          ? "bg-[#0B3B2E] text-white shadow-[0_8px_18px_-12px_rgba(11,59,46,0.8)]"
          : "text-[#0B3B2E]/70 hover:bg-[#0B3B2E]/5 hover:text-[#0B3B2E]"
      )}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

export function AnalysisShell({
  children,
  active = "latest",
}: {
  children: ReactNode;
  active?: ActiveNav;
}) {
  return (
    <div
      dir="rtl"
      lang="ar"
      className="analysis-light mx-auto w-full max-w-6xl rounded-3xl bg-[#F7F3EC] p-4 sm:p-6"
    >
      {PHASE1_SAMPLE_DATA ? (
        <div className="mb-4 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-xs font-bold leading-6 text-amber-900">
          نسخة تجريبية — البيانات المعروضة للتصميم فقط وليست تحليلاً فعلياً.
        </div>
      ) : null}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#0B3B2E]/10 bg-white/80 px-3 py-2 shadow-sm backdrop-blur">
        <nav aria-label="التنقل الرئيسي" className="flex items-center gap-1">
          <NavLink href="/analysis" active={active === "latest"}>
            التحليل اليومي
          </NavLink>
          <NavLink href="/analysis/archive" active={active === "archive"}>
            الأرشيف
          </NavLink>
        </nav>
        {APP_IS_LIVE ? (
          <ButtonLink
            href={APP_DOWNLOAD_URL}
            external
            variant="gold"
            className="px-4 py-2 text-xs"
            icon={<DownloadIcon className="h-4 w-4" />}
          >
            حمّل جرامك
          </ButtonLink>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24B]/40 bg-[#C9A24B]/10 px-3 py-2 text-xs font-bold text-[#8A6A1F]">
            قريباً على Google Play
          </span>
        )}
      </div>

      {children}
    </div>
  );
}
