"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { READY_COPY, READY_STICKER_META, READY_STICKERS } from "../lib/whatsapp-audio-stickers/readyStickers";
import type { StickerLocale } from "../lib/whatsapp-audio-stickers/types";

const CATEGORY_FILTERS = [
  {
    key: "egyptian",
    ar: "إفيهات مصرية",
    en: "Egyptian memes",
    match: (category: string) => category.includes("إفيهات مصرية"),
  },
  {
    key: "funny",
    ar: "مضحكة",
    en: "Funny",
    match: (category: string) => category.includes("مضحكة"),
  },
  {
    key: "religious",
    ar: "أدعية",
    en: "Religious",
    match: (category: string) => category.includes("أدعية"),
  },
  {
    key: "greetings",
    ar: "تحيات",
    en: "Greetings",
    match: (category: string) => category.includes("تحيات"),
  },
  {
    key: "celebrations",
    ar: "تهاني",
    en: "Celebrations",
    match: (category: string) => category.includes("تهاني"),
  },
  {
    key: "memes",
    ar: "إفيهات",
    en: "Memes",
    match: (category: string) => category.includes("إفيهات"),
  },
] as const;

type CategoryKey = "all" | (typeof CATEGORY_FILTERS)[number]["key"];

export default function ReadyVoiceStickers({ locale }: { locale: StickerLocale }) {
  const t = READY_COPY[locale];
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "sound" | "silent">("all");
  const [category, setCategory] = useState<CategoryKey>("all");
  const [animate, setAnimate] = useState(true);
  const [playToken, setPlayToken] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stickers = useMemo(() => READY_STICKERS, []);
  const withSound = useMemo(() => stickers.filter((s) => s.audio).length, [stickers]);
  const visibleStickers = useMemo(
    () =>
      stickers.filter((sticker) => {
        const soundMatches =
          filter === "all" ? true : filter === "sound" ? Boolean(sticker.audio) : !sticker.audio;
        if (!soundMatches) return false;
        if (category === "all") return true;
        const option = CATEGORY_FILTERS.find((item) => item.key === category);
        if (!option) return true;
        return option.match(READY_STICKER_META[sticker.id]?.categoryAr ?? "");
      }),
    [category, filter, stickers],
  );

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) setAnimate(false);
    const onChange = (event: MediaQueryListEvent) => setAnimate(!event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggle = (id: string, src: string | null) => {
    if (!src) return;
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    audioRef.current?.pause();
    const audio = new Audio(src);
    audioRef.current = audio;
    audio.onended = () => setPlayingId((current) => (current === id ? null : current));
    void audio.play().catch(() => setPlayingId(null));
    setPlayToken((value) => value + 1);
    setPlayingId(id);
  };

  return (
    <section id="ready-stickers" className="mt-10 scroll-mt-24" aria-labelledby="ready-stickers-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-black tracking-[0.12em] text-[#C89B3C]">{t.badge}</p>
          <h2 id="ready-stickers-title" className="mt-1 text-xl font-black text-[#083B2E] sm:text-2xl">
            {t.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-7 text-[#5E6B66]">{t.subtitle}</p>
        </div>
        <p className="rounded-full border border-[#D9D0BE] bg-white px-3 py-1.5 text-xs font-black text-[#0C5A46]">
          {stickers.length} {t.count} · {withSound} {locale === "ar" ? "بصوت" : "with sound"}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {(
          [
            ["all", locale === "ar" ? "الكل" : "All"],
            ["sound", locale === "ar" ? "بصوت" : "With sound"],
            ["silent", locale === "ar" ? "بدون صوت" : "No sound"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setFilter(value);
              if (value === "all") setCategory("all");
            }}
            aria-pressed={filter === value}
            className={`min-h-[34px] rounded-full border px-3 text-[11px] font-black transition-colors ${
              filter === value
                ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                : "border-[#D9D0BE] bg-white text-[#5E6B66] hover:border-[#C89B3C]"
            }`}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setAnimate((value) => !value)}
          aria-pressed={!animate}
          className="ms-auto min-h-[34px] rounded-full border border-[#D9D0BE] bg-white px-3 text-[11px] font-black text-[#5E6B66] transition-colors hover:border-[#C89B3C]"
        >
          {animate
            ? locale === "ar"
              ? "⏸️ إيقاف الحركة"
              : "⏸️ Pause motion"
            : locale === "ar"
              ? "▶️ تشغيل الحركة"
              : "▶️ Play motion"}
        </button>
      </div>

      <div
        role="group"
        aria-label={locale === "ar" ? "فلترة حسب التصنيف" : "Filter by category"}
        className="mt-2 flex flex-wrap items-center gap-1.5"
      >
        <span className="me-0.5 text-[10px] font-bold text-[#8A5A12]">
          {locale === "ar" ? "التصنيف:" : "Category:"}
        </span>
        {CATEGORY_FILTERS.map((option) => {
          const active = category === option.key;
          return (
            <button
              key={option.key}
              type="button"
              onClick={() => setCategory(active ? "all" : option.key)}
              aria-pressed={active}
              className={`min-h-[32px] rounded-full border px-3 text-[10.5px] font-bold transition-colors ${
                active
                  ? "border-[#C89B3C] bg-[#FBF7EE] text-[#8A5A12]"
                  : "border-[#E3DAC8] bg-white text-[#5E6B66] hover:border-[#C89B3C]"
              }`}
            >
              {locale === "ar" ? option.ar : option.en}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
        {visibleStickers.map((sticker) => {
          const active = playingId === sticker.id;
          const meta = READY_STICKER_META[sticker.id];
          const stickerTitle = meta ? (locale === "ar" ? meta.ar : meta.en) : sticker.id;
          const stickerCategory = meta ? (locale === "ar" ? meta.categoryAr : meta.categoryEn) : "";
          const stickerAlt =
            locale === "ar"
              ? `${stickerTitle} — ستيكر واتساب صوتي جاهز للتحميل`
              : `${stickerTitle} — ready WhatsApp sound sticker`;
          return (
            <div
              key={sticker.id}
              className={`group relative rounded-2xl border bg-white p-2 transition-colors ${
                active ? "border-[#C89B3C] shadow-[0_0_0_3px_rgba(200,155,60,0.15)]" : "border-[#E3DAC8]"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(sticker.id, sticker.audio)}
                className="block w-full rounded-xl bg-[#FBF7EE] p-1"
              >
                <span
                  className={`absolute end-3 top-3 z-10 rounded-full px-1.5 py-0.5 text-[9px] font-black text-white ${
                    sticker.audio ? "bg-[#0C5A46]/85" : "bg-[#6F6049]/80"
                  }`}
                  aria-hidden="true"
                >
                  {sticker.audio ? "🔊" : "🔇"}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={active ? `${sticker.id}-playing-${playToken}` : sticker.id}
                  src={active || animate ? sticker.thumb : sticker.still}
                  alt={stickerAlt}
                  loading="lazy"
                  decoding="async"
                  width={200}
                  height={200}
                  className="mx-auto h-auto w-full max-w-[112px] select-none drop-shadow-[0_5px_10px_rgba(8,59,46,0.18)]"
                />
                <span className="mt-1 block text-center text-[9px] font-bold leading-4 text-[#083B2E]">
                  {stickerTitle}
                </span>
                <span className="block text-center text-[9px] font-medium leading-4 text-[#8A5A12]">
                  {stickerCategory}
                </span>
                <span
                  className={`mt-0.5 block text-center text-[10px] font-black ${
                    sticker.audio ? "text-[#0C5A46]" : "text-[#6F6049]"
                  }`}
                >
                  {sticker.audio ? (active ? "◼ " + t.stop : "▶ " + t.play) : t.silent}
                </span>
              </button>

              <div className="mt-1 flex flex-col gap-1">
                <a
                  href={sticker.webp}
                  download={`${sticker.id}.webp`}
                  className="rounded-lg border border-[#E3DAC8] px-1.5 py-1 text-center text-[10px] font-black text-[#083B2E] hover:border-[#C89B3C]"
                >
                  ⬇ {t.downloadSticker}
                </a>
                {sticker.audio ? (
                  <a
                    href={sticker.audio}
                    download={`${sticker.id}.mp3`}
                    className="rounded-lg border border-[#0C5A46]/20 bg-[#F3F8F5] px-1.5 py-1 text-center text-[10px] font-black text-[#0C5A46] hover:border-[#0C5A46]"
                  >
                    ⬇ {t.downloadSound}
                  </a>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      {visibleStickers.length === 0 && (
        <p className="mt-4 rounded-xl border border-[#E3DAC8] bg-white px-4 py-3 text-center text-xs font-bold text-[#5E6B66]">
          {locale === "ar"
            ? "مفيش ستيكرات مطابقة للفلاتر دي. جرّب «الكل» أو تصنيف تاني."
            : "No stickers match these filters. Try All or another category."}
        </p>
      )}
    </section>
  );
}
