"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const CDN = "https://adwatak.cloud/stickers-eg/";

type Sticker = {
  id: string;
  thumb: string;
  audio: string | null;
  webp: string;
  dur: number | null;
  kb: number;
};

type Catalog = { total: number; with_audio: number; items: Sticker[] };

const COPY = {
  ar: {
    dir: "rtl" as const,
    loading: "بنجهّز المكتبة…",
    error: "تعذّر تحميل المكتبة. حدّث الصفحة وحاول تاني.",
    count: (n: number) => `${n} ملصق`,
    searchPlaceholder: "دوّر برقم الملصق…",
    soundOnly: "بالصوت بس",
    all: "الكل",
    play: "شغّل الصوت",
    stop: "إيقاف",
    downloadSticker: "تحميل الملصق",
    downloadAudio: "تحميل الصوت",
    loadMore: "حمّل 60 ملصق كمان",
    empty: "مفيش نتائج مطابقة.",
    shuffle: "شغّل ملصق عشوائي",
    secs: "ث",
  },
  en: {
    dir: "ltr" as const,
    loading: "Loading the library…",
    error: "Could not load the library. Refresh and try again.",
    count: (n: number) => `${n} stickers`,
    searchPlaceholder: "Search by sticker number…",
    soundOnly: "With sound only",
    all: "All",
    play: "Play sound",
    stop: "Stop",
    downloadSticker: "Download sticker",
    downloadAudio: "Download audio",
    loadMore: "Load 60 more",
    empty: "No matching stickers.",
    shuffle: "Play a random sticker",
    secs: "s",
  },
};

const PAGE = 60;

export default function EgyptianStickerLibrary({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [soundOnly, setSoundOnly] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [playing, setPlaying] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(CDN + "catalog.json", { cache: "force-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: Catalog) => {
        if (alive) setCatalog(data);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const play = useCallback(
    (item: Sticker) => {
      if (!item.audio) return;
      if (playing === item.id) {
        audioRef.current?.pause();
        setPlaying(null);
        return;
      }
      if (!audioRef.current) audioRef.current = new Audio();
      const el = audioRef.current;
      el.src = CDN + item.audio;
      el.currentTime = 0;
      el.onended = () => setPlaying(null);
      void el.play().then(() => setPlaying(item.id)).catch(() => setPlaying(null));
    },
    [playing]
  );

  const items = catalog?.items ?? [];

  const filtered = useMemo(() => {
    const q = query.trim();
    return items.filter((item) => {
      if (soundOnly && !item.audio) return false;
      if (!q) return true;
      return item.id.toLowerCase().includes(q.toLowerCase());
    });
  }, [items, query, soundOnly]);

  const shown = filtered.slice(0, visible);

  const shuffle = () => {
    const pool = filtered.filter((i) => i.audio);
    if (!pool.length) return;
    play(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <section dir={t.dir} className="mx-auto w-full max-w-6xl px-4 pb-16">
      <div className="mb-6 rounded-3xl border border-[#D4C5A9] bg-[#F8F4EC] p-5 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold text-[#0C5A46] dark:text-[#E6BE63]">
            {catalog ? t.count(catalog.with_audio) : t.loading}
          </div>
          <button
            type="button"
            onClick={shuffle}
            className="rounded-full bg-[#0C5A46] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#083B2E]"
          >
            {t.shuffle}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE);
            }}
            placeholder={t.searchPlaceholder}
            dir="ltr"
            className="w-full max-w-xs rounded-full border border-[#D4C5A9] bg-white px-4 py-2 text-sm text-[#3A3129] outline-none focus:border-[#0C5A46] dark:border-white/15 dark:bg-[#141414] dark:text-white"
          />
          <div className="flex overflow-hidden rounded-full border border-[#D4C5A9] dark:border-white/15">
            <button
              type="button"
              onClick={() => {
                setSoundOnly(false);
                setVisible(PAGE);
              }}
              className={`px-4 py-2 text-sm font-semibold ${
                !soundOnly ? "bg-[#0C5A46] text-white" : "bg-white text-[#8B7355] dark:bg-transparent dark:text-white/70"
              }`}
            >
              {t.all}
            </button>
            <button
              type="button"
              onClick={() => {
                setSoundOnly(true);
                setVisible(PAGE);
              }}
              className={`px-4 py-2 text-sm font-semibold ${
                soundOnly ? "bg-[#0C5A46] text-white" : "bg-white text-[#8B7355] dark:bg-transparent dark:text-white/70"
              }`}
            >
              {t.soundOnly}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{t.error}</p>
      )}

      {!error && !catalog && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-2xl bg-[#E7DECB] dark:bg-white/10" />
          ))}
        </div>
      )}

      {catalog && shown.length === 0 && (
        <p className="rounded-2xl bg-[#F8F4EC] p-6 text-center text-sm text-[#8B7355] dark:bg-white/5 dark:text-white/60">
          {t.empty}
        </p>
      )}

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {shown.map((item) => {
          const active = playing === item.id;
          return (
            <article
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl border bg-white p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-[#151515] ${
                active ? "border-[#0E7A5F] ring-2 ring-[#0E7A5F]/40" : "border-[#E3D8C0] dark:border-white/10"
              }`}
            >
              <button
                type="button"
                onClick={() => play(item)}
                aria-label={active ? t.stop : t.play}
                className="block w-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CDN + item.thumb + "?v=2"}
                  alt={`${isAr ? "ملصق صوتي" : "audio sticker"} ${item.id.slice(-4)}`}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="aspect-square w-full rounded-xl bg-[#F8F4EC] object-contain dark:bg-black/30"
                />
              </button>

              <div className="mt-2 flex items-center justify-between gap-1 text-[11px] text-[#8B7355] dark:text-white/60">
                <span dir="ltr">{item.dur ? `${Math.round(item.dur)}${t.secs}` : "—"}</span>
                <span className={`rounded-full px-1.5 py-0.5 ${item.audio ? "bg-[#E9F5EF] text-[#0C5A46] dark:bg-[#0C5A46]/30 dark:text-[#9FE0C8]" : "bg-[#F3EDE1] text-[#8B7355] dark:bg-white/10"}`}>
                  {item.audio ? "♪" : "•"}
                </span>
              </div>

              <div className="mt-1 flex gap-1">
                <a
                  href={CDN + item.webp}
                  target="_blank"
                  rel="noopener"
                  className="flex-1 rounded-lg bg-[#0C5A46] py-1 text-center text-[11px] font-semibold text-white transition hover:bg-[#083B2E]"
                >
                  {isAr ? "الملصق" : "WebP"}
                </a>
                {item.audio && (
                  <a
                    href={CDN + item.audio}
                    target="_blank"
                    rel="noopener"
                    className="flex-1 rounded-lg bg-[#E6BE63] py-1 text-center text-[11px] font-semibold text-[#3A3129] transition hover:bg-[#d8ad4f]"
                  >
                    {isAr ? "الصوت" : "MP3"}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length > visible && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="rounded-full border border-[#0C5A46] px-6 py-2 text-sm font-semibold text-[#0C5A46] transition hover:bg-[#0C5A46] hover:text-white dark:border-[#E6BE63] dark:text-[#E6BE63]"
          >
            {t.loadMore}
          </button>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-[#8B7355] dark:text-white/50">
        {isAr
          ? "دوس على الملصق تسمع صوته · نزّل الـWebP والـMP3 وحطهم في محرر ملصقات واتساب"
          : "Tap a sticker to hear it · download the WebP and MP3, then import them into the WhatsApp sticker maker"}
      </p>
    </section>
  );
}
