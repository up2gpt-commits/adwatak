"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TasbeehLocale } from "@/app/lib/tasbeeh";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.sacredpath.qiblalens";
const STORAGE_KEY = "qibla_lens_tasbeeh_promo_v1";
const DISMISS_MS = 7 * 24 * 60 * 60 * 1000;
const OPEN_DELAY_MS = 2200;

const ARABESQUE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23E6BE63' stroke-opacity='.55' stroke-width='.7'%3E%3Cpath d='M40 3l9 28 28 9-28 9-9 28-9-28-28-9 28-9z'/%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3C/g%3E%3C/svg%3E\")";

const COPY = {
  ar: {
    dir: "rtl" as const,
    eyebrow: "تطبيق Qibla Lens",
    title: "ذكرك وقرآنك وقبلتك… في تطبيق واحد",
    description:
      "سبحة إلكترونية وأذكار يومية، والقرآن الكريم بأصوات شيوخ كثيرة، واتجاه القبلة بالكاميرا — كل ذلك في تطبيق واحد هادئ.",
    features: ["📿 سبحة", "🎧 قرآن", "🧭 اتجاه القبلة"],
    cta: "حمّل Qibla Lens من Google Play",
    later: "لاحقاً",
    close: "إغلاق",
    screen: "/images/blog/qibla-lens/promo-tasbeeh-screen.webp",
    screenAlt: "شاشة التسبيح والأذكار في تطبيق Qibla Lens",
  },
  en: {
    dir: "ltr" as const,
    eyebrow: "Qibla Lens app",
    title: "Your dhikr, Quran, and Qibla — in one app",
    description:
      "A daily tasbeeh and adhkar, Quran recitations from many reciters, and camera Qibla direction — all in one calm app.",
    features: ["📿 Tasbeeh", "🎧 Quran", "🧭 Qibla direction"],
    cta: "Get Qibla Lens on Google Play",
    later: "Maybe later",
    close: "Close",
    screen: "/images/blog/qibla-lens/en-tasbeeh.webp",
    screenAlt: "Qibla Lens tasbeeh and dhikr screen",
  },
};

export default function TasbeehAppPromo({
  locale,
  blocked = false,
}: {
  locale: TasbeehLocale;
  blocked?: boolean;
}) {
  const t = COPY[locale];
  const [open, setOpen] = useState(false);
  const blockedRef = useRef(blocked);
  const closeRef = useRef<HTMLButtonElement>(null);
  blockedRef.current = blocked;

  useEffect(() => {
    let hidden = false;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const seen = raw ? Number(raw) : 0;
      hidden = Number.isFinite(seen) && seen > 0 && Date.now() - seen < DISMISS_MS;
    } catch {}
    if (hidden) return;

    const timer = window.setTimeout(() => {
      if (!blockedRef.current) setOpen(true);
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, dismiss]);

  useEffect(() => {
    if (open && blocked) setOpen(false);
  }, [blocked, open]);

  if (!open) return null;

  return (
    <>
      <style>{`
        @keyframes tasbeehPromoIn {
          from { opacity: 0; transform: translateY(22px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tasbeeh-promo-card { animation: none !important; }
        }
      `}</style>
      <div
        className="fixed inset-0 z-[95] flex items-center justify-center bg-[#04110D]/65 p-3 backdrop-blur-sm sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qibla-lens-tasbeeh-title"
        aria-describedby="qibla-lens-tasbeeh-desc"
        dir={t.dir}
        onClick={(event) => {
          if (event.target === event.currentTarget) dismiss();
        }}
      >
        <div
          className="tasbeeh-promo-card relative w-full max-w-[480px]"
          style={{
            animation: "tasbeehPromoIn 340ms cubic-bezier(0.34, 1.56, 0.64, 1) both",
          }}
        >
          <div className="max-h-[92vh] overflow-y-auto overflow-x-hidden rounded-[28px] border border-[#C89B3C]/25 bg-[#FBF7EE] shadow-[0_28px_70px_rgba(8,59,46,0.35)]">
            <div className="relative h-[204px] overflow-hidden bg-gradient-to-br from-[#0C5A46] via-[#083B2E] to-[#04110D] sm:h-[222px]">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                style={{ backgroundImage: ARABESQUE, backgroundSize: "80px 80px" }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#E6BE63]/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-8 -top-12 h-32 w-32 rounded-full border border-[#E6BE63]/15"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#10B981]/20 blur-3xl"
                aria-hidden="true"
              />

              <div className="absolute left-3 top-4 z-20 flex items-center gap-1.5 rounded-full border border-[#E6BE63]/30 bg-[#04110D]/40 px-2.5 py-1 text-[10px] font-black text-[#F2DCA8] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E6BE63]" aria-hidden="true" />
                Qibla Lens
              </div>

              <div
                className="absolute left-1/2 top-10 h-[178px] w-[126px] -translate-x-1/2 rounded-[34px] bg-[#E6BE63]/15 blur-2xl sm:top-11 sm:h-[194px] sm:w-[138px]"
                aria-hidden="true"
              />
              <div className="absolute left-1/2 top-4 z-10 h-[188px] w-[106px] -translate-x-1/2 -rotate-2 overflow-hidden rounded-[23px] border-[4px] border-[#0A0A0A] bg-[#0A0A0A] shadow-[0_24px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:h-[206px] sm:w-[116px]">
                <img
                  src={t.screen}
                  alt={t.screenAlt}
                  width={360}
                  height={640}
                  className="h-full w-full rounded-[19px] object-cover object-top"
                />
              </div>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E6BE63]/60 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="relative px-5 pb-4 text-start sm:px-6 sm:pb-6">
              <img
                src="/images/blog/qibla-lens/icon.webp"
                alt="Qibla Lens"
                width={64}
                height={64}
                className="-mt-8 h-16 w-16 rounded-2xl border-[4px] border-[#FBF7EE] bg-[#FBF7EE] object-cover shadow-[0_10px_24px_rgba(8,59,46,0.2)]"
              />

              <p
                className={`mt-3 text-[10px] font-black text-[#C89B3C] ${
                  locale === "ar" ? "" : "uppercase tracking-[0.14em]"
                }`}
              >
                {t.eyebrow}
              </p>
              <h2
                id="qibla-lens-tasbeeh-title"
                className="mt-1 text-balance text-xl font-black leading-8 text-[#083B2E] sm:text-2xl sm:leading-9"
              >
                {t.title}
              </h2>
              <p
                id="qibla-lens-tasbeeh-desc"
                className="mt-2 text-sm leading-7 text-[#5E6B66]"
              >
                {t.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {t.features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center rounded-full border border-[#0C5A46]/15 bg-[#0C5A46]/[0.06] px-2.5 py-1 text-[11px] font-bold text-[#0C5A46]"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={dismiss}
                className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0C5A46] px-4 py-3.5 text-sm font-black text-white shadow-lg shadow-[#0C5A46]/20 transition-colors hover:bg-[#083B2E] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-xs"
                  aria-hidden="true"
                >
                  ▶
                </span>
                <span>{t.cta}</span>
              </a>
              <button
                type="button"
                onClick={dismiss}
                className="mt-1 min-h-[44px] w-full rounded-xl px-4 py-2.5 text-xs font-bold text-[#5E6B66] underline decoration-[#5E6B66]/30 underline-offset-4 transition-colors hover:text-[#083B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                {t.later}
              </button>
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={dismiss}
            aria-label={t.close}
            className="absolute right-3 top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-lg text-white backdrop-blur-md transition-colors hover:bg-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6BE63]"
          >
            ✕
          </button>
        </div>
      </div>
    </>
  );
}
