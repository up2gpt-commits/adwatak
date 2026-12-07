import Link from "next/link";
import type { ReactNode } from "react";
import { APP_IS_LIVE } from "./config";
import { formatNumber, formatPriceNumber, scoreLabel, verdictLabels } from "./format";
import type { AnalysisVerdict, AnalysisLang, BreadcrumbItem } from "./types";

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

type BadgeTone = "gold" | "green" | "red" | "neutral" | "dark";

const badgeTones: Record<BadgeTone, string> = {
  gold: "border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#8A6A1F]",
  green: "border-emerald-200 bg-emerald-50 text-emerald-800",
  red: "border-rose-200 bg-rose-50 text-rose-700",
  neutral: "border-[#0B3B2E]/10 bg-[#0B3B2E]/5 text-[#0B3B2E]",
  dark: "border-white/20 bg-white/10 text-white",
};

export function Badge({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold leading-none",
        badgeTones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function VerdictBadge({
  verdict,
  className,
}: {
  verdict: AnalysisVerdict;
  className?: string;
}) {
  const tone: BadgeTone =
    verdict === "BULLISH" ? "green" : verdict === "BEARISH" ? "red" : "gold";
  return (
    <Badge tone={tone} className={className}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {verdictLabels[verdict]}
    </Badge>
  );
}

export function ScorePill({ score }: { score: number }) {
  const safe = Math.max(0, Math.min(100, Math.round(score)));
  const tone =
    safe >= 60
      ? "bg-emerald-50 text-emerald-700"
      : safe <= 40
        ? "bg-rose-50 text-rose-700"
        : "bg-[#C9A24B]/10 text-[#8A6A1F]";
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums",
        tone
      )}
    >
      {scoreLabel(safe)}
    </span>
  );
}

type ProgressTone = "gold" | "green" | "red" | "neutral";

const progressTones: Record<ProgressTone, string> = {
  gold: "bg-[#C9A24B]",
  green: "bg-emerald-500",
  red: "bg-rose-500",
  neutral: "bg-[#0B3B2E]",
};

export function ProgressBar({
  value,
  tone = "gold",
  className,
  label,
}: {
  value: number;
  tone?: ProgressTone;
  className?: string;
  label?: string;
}) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cx(
        "h-2 w-full overflow-hidden rounded-full bg-[#0B3B2E]/10",
        className
      )}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safe)}
    >
      <div
        className={cx("h-full rounded-full transition-[width]", progressTones[tone])}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}

export function Money({
  value,
  symbol = "ج.م",
  position = "after",
  className,
  symbolClassName,
}: {
  value: number;
  symbol?: string;
  position?: "before" | "after";
  className?: string;
  symbolClassName?: string;
}) {
  const amount = <span className="tabular-nums">{formatPriceNumber(value)}</span>;
  const currency = (
    <span
      className={cx(
        "text-[0.56em] font-normal opacity-80",
        position === "after" ? "ms-1" : "me-1",
        symbolClassName
      )}
    >
      {symbol}
    </span>
  );

  return (
    <span className={cx("inline-flex items-baseline whitespace-nowrap", className)}>
      {position === "before" ? currency : null}
      {amount}
      {position === "after" ? currency : null}
    </span>
  );
}

type ButtonVariant = "gold" | "outline" | "dark";

const buttonVariants: Record<ButtonVariant, string> = {
  gold: "bg-[#C9A24B] text-[#12251E] hover:bg-[#E9CB84] focus-visible:outline-[#C9A24B]",
  outline:
    "border border-[#0B3B2E]/20 bg-transparent text-[#0B3B2E] hover:border-[#0B3B2E]/40 hover:bg-[#0B3B2E]/5 focus-visible:outline-[#0B3B2E]",
  dark: "bg-[#0B3B2E] text-white hover:bg-[#0F4A39] focus-visible:outline-[#0B3B2E]",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  external = false,
  className,
  icon,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  icon?: ReactNode;
}) {
  const classes = cx(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    buttonVariants[variant],
    className
  );

  const colorStyle = variant === "gold" ? { color: "#12251E" } : undefined;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        style={colorStyle}
      >
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} style={colorStyle}>
      {children}
      {icon}
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="مسار التنقل" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-[#77685A]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="rounded-md transition hover:text-[#0B3B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "font-semibold text-[#0B3B2E]" : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? (
                <span aria-hidden="true" className="text-[#C9A24B]">
                  ‹
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A24B]">
            {eyebrow}
          </div>
        ) : null}
        <Heading className="text-2xl font-extrabold leading-tight text-[#0B3B2E] sm:text-3xl">
          {title}
        </Heading>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#77685A]">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function GoldMedallion({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-9 w-9 text-base",
    md: "h-12 w-12 text-xl",
    lg: "h-16 w-16 text-3xl",
  } as const;

  return (
    <span
      className={cx(
        "inline-grid shrink-0 place-items-center rounded-full border border-white/30 bg-gradient-to-br from-[#F4E8D0] via-[#C9A24B] to-[#9A7424] font-black text-[#2A1D0B] shadow-[0_8px_24px_-10px_rgba(201,162,75,0.9)]",
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      ج
    </span>
  );
}

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24B]"
      aria-label="أدواتك — الصفحة الرئيسية"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#0B3B2E] text-lg font-black text-[#E9CB84] shadow-[0_8px_20px_-12px_rgba(11,59,46,0.8)]">
        أ
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-extrabold text-[#0B3B2E]">أدواتك</span>
        {!compact ? (
          <span className="block text-[11px] font-medium text-[#77685A]">
            تحليل الذهب اليومي
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function CtaCard({
  title = "تابع التحليل كل يوم",
  description = "كل تقرير جديد يوصلك أول ما ينزل، مع الأسعار والمستويات والسيناريوهات في تطبيق جرامك.",
  href,
  buttonLabel = "حمّل جرامك",
  note = "متاح على Google Play — مجانًا.",
  lang = "ar",
}: {
  title?: string;
  description?: string;
  href: string;
  buttonLabel?: string;
  note?: string;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#0B3B2E] p-6 text-white shadow-[0_24px_70px_-30px_rgba(11,59,46,0.8)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 0%, rgba(201,162,75,0.28), transparent 42%), radial-gradient(circle at 100% 100%, rgba(233,203,132,0.16), transparent 40%)",
        }}
        aria-hidden="true"
      />
      <div className="relative">
        <GoldMedallion size="sm" />
        <h3 className="mt-4 text-xl font-extrabold leading-snug">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-white/70">{description}</p>
        {APP_IS_LIVE ? (
          <ButtonLink
            href={href}
            external
            variant="gold"
            className="mt-5 w-full"
            icon={<DownloadIcon className="h-4 w-4" />}
          >
            {buttonLabel}
          </ButtonLink>
        ) : (
          <span className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-[#E9CB84]">
            {isEn ? "Coming Soon on Google Play" : "قريباً على Google Play"}
          </span>
        )}
        <p className="mt-3 text-[11px] text-white/70">
          {APP_IS_LIVE
            ? note
            : isEn
              ? "The Google Play link will appear once the listing is live."
              : "سيُضاف رابط Google Play فور نشر التطبيق."}
        </p>
      </div>
    </div>
  );
}

export function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function ChartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7 15 4-4 3 3 5-6" />
    </svg>
  );
}

export function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c3 3.5 3 14 0 18" />
      <path d="M12 3c-3 3.5-3 14 0 18" />
    </svg>
  );
}

export function MoodIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2" />
      <path d="M9 9h.01M15 9h.01" />
    </svg>
  );
}

export function GaugeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 15a8 8 0 1 1 16 0" />
      <path d="m12 15 4-4" />
      <circle cx="12" cy="15" r="1.4" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function NewsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 4h14v16H5z" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </svg>
  );
}

export function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.7 1.7 3.3-3.4" />
    </svg>
  );
}

export function SparkIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="M19 17.5v3M17.5 19h3" />
    </svg>
  );
}

export function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </svg>
  );
}

export function getScoreTone(score: number): ProgressTone {
  if (score >= 60) return "green";
  if (score <= 40) return "red";
  return "gold";
}

export function formatPlainNumber(value: number): string {
  return formatNumber(value);
}
