"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Sticker, StickerCatalog } from "@/app/lib/egyptianStickers";
import { sortStickersForDisplay } from "@/app/lib/egyptianStickers";

const STICKERS_CDN = "https://adwatak.cloud/stickers-eg";

type SoundFilter = "all" | "sound" | "silent";

const PAGE = 60;

const COPY = {
  ar: {
    dir: "rtl" as const,
    loading: "بنجهّز المكتبة…",
    error: "تعذّر تحميل المكتبة. حدّث الصفحة وحاول تاني.",
    summary: (total: number, withAudio: number) =>
      `${total} ملصق · ${withAudio} بصوت`,
    results: (n: number) => `${n} نتيجة`,
    searchPlaceholder: "ابحث بالإفيه أو الكلمة أو الرقم…",
    filters: {
      all: "الكل",
      sound: "بالصوت بس",
      silent: "بدون صوت",
    },
    allTags: "كل التصنيفات",
    play: "تشغيل",
    stop: "إيقاف",
    silent: "بدون صوت",
    loadMore: "حمّل 60 ملصق كمان",
    empty: "مفيش نتائج مطابقة. جرّب «الكل» أو امسح البحث.",
    shuffle: "شغّل ملصق عشوائي",
    makeSticker: "اصنع ستيكرك",
    secs: "ث",
    kb: "ك.ب",
    stickerDownload: "الملصق",
    audioDownload: "الصوت",
    downloadSticker: "تحميل الملصق WebP",
    downloadAudio: "تحميل الصوت MP3",
  },
  en: {
    dir: "ltr" as const,
    loading: "Loading the library…",
    error: "Could not load the library. Refresh and try again.",
    summary: (total: number, withAudio: number) =>
      `${total} stickers · ${withAudio} with sound`,
    results: (n: number) => `${n} result${n === 1 ? "" : "s"}`,
    searchPlaceholder: "Search by phrase, tag, or number…",
    filters: {
      all: "All",
      sound: "With sound",
      silent: "No sound",
    },
    allTags: "All tags",
    play: "Play",
    stop: "Stop",
    silent: "No sound",
    loadMore: "Load 60 more",
    empty: "No matching stickers. Try All or clear the search box.",
    shuffle: "Play a random sticker",
    makeSticker: "Make a sticker",
    secs: "s",
    kb: "KB",
    stickerDownload: "WebP",
    audioDownload: "MP3",
    downloadSticker: "Download WebP sticker",
    downloadAudio: "Download MP3 audio",
  },
};

export default function EgyptianStickerLibrary({
  locale,
  initialCatalog = null,
}: {
  locale: "ar" | "en";
  initialCatalog?: StickerCatalog | null;
}) {
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [catalog, setCatalog] = useState<StickerCatalog | null>(initialCatalog);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SoundFilter>("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [visible, setVisible] = useState(PAGE);
  const [playing, setPlaying] = useState<string | null>(null);
  const [playToken, setPlayToken] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (initialCatalog) return;
    let alive = true;
    fetch(`${STICKERS_CDN}/catalog.json`, { cache: "force-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: StickerCatalog) => {
        if (alive) setCatalog(data);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, [initialCatalog]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const items = useMemo(
    () => sortStickersForDisplay(catalog?.items ?? []),
    [catalog]
  );
  const baseUrl = (catalog?.base ?? STICKERS_CDN).replace(/\/+$/, "");
  const makerHref = isAr
    ? "/tools/whatsapp-audio-stickers"
    : "/en/tools/whatsapp-audio-stickers";

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const rawTag of item.tags ?? []) {
        const tag = rawTag.trim();
        if (!tag) continue;
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([tag]) => tag);
  }, [items]);

  const play = useCallback(
    (item: Sticker) => {
      if (!item.audio) return;
      if (playing === item.id) {
        audioRef.current?.pause();
        setPlaying(null);
        return;
      }
      audioRef.current?.pause();
      setPlayToken((value) => value + 1);
      setPlaying(item.id);
      const audio = new Audio(`${baseUrl}/${item.audio}`);
      audioRef.current = audio;
      audio.onended = () => {
        if (audioRef.current === audio) setPlaying(null);
      };
      void audio.play().catch(() => {
        if (audioRef.current === audio) setPlaying(null);
      });
    },
    [playing, baseUrl]
  );

  const preload = useCallback(
    (item: Sticker) => {
      if (!item.audio || preloadedRef.current.has(item.id)) return;
      preloadedRef.current.add(item.id);
      const image = new Image();
      image.src = `${baseUrl}/${item.webp}`;
      const audio = new Audio();
      audio.preload = "auto";
      audio.src = `${baseUrl}/${item.audio}`;
    },
    [baseUrl]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === "sound" && !item.audio) return false;
      if (filter === "silent" && item.audio) return false;
      if (selectedTag && !(item.tags ?? []).includes(selectedTag)) return false;
      if (!q) return true;
      const haystack = [
        item.id,
        item.title ?? "",
        item.title_en ?? "",
        ...(item.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query, filter, selectedTag]);

  const shown = filtered.slice(0, visible);

  const countLabel = catalog
    ? query.trim() || filter !== "all" || selectedTag
      ? t.results(filtered.length)
      : t.summary(catalog.total, catalog.with_audio)
    : t.loading;

  const shuffle = () => {
    const pool = filtered.filter((item) => item.audio);
    if (!pool.length) return;
    play(pool[Math.floor(Math.random() * pool.length)]);
  };

  const setSoundFilter = (value: SoundFilter) => {
    setFilter(value);
    setVisible(PAGE);
  };

  return (
    <section dir={t.dir} className="mx-auto w-full max-w-6xl px-0 pb-12 sm:px-4">
      <div className="mb-5 rounded-3xl border border-[#E3DAC8] bg-[#FBF7EE] p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-black text-[#083B2E]">{countLabel}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={makerHref}
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border border-[#C89B3C] bg-[#FBF7EE] px-4 text-xs font-black text-[#8A5A12] transition-colors hover:bg-[#F7EFD9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <span aria-hidden="true">✨</span>
              {t.makeSticker}
            </Link>
            <button
              type="button"
              onClick={shuffle}
              className="min-h-[38px] rounded-full bg-[#0C5A46] px-4 text-xs font-black text-white transition-colors hover:bg-[#083B2E]"
            >
              {t.shuffle}
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE);
            }}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            dir="auto"
            className="w-full rounded-full border border-[#D9D0BE] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#083B2E] placeholder:text-[#8B9691] focus:border-[#0C5A46] focus:outline-none sm:max-w-xs"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ["all", t.filters.all],
                ["sound", t.filters.sound],
                ["silent", t.filters.silent],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setSoundFilter(value)}
                aria-pressed={filter === value}
                className={`min-h-[36px] rounded-full border px-3 text-[11px] font-black transition-colors ${
                  filter === value
                    ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                    : "border-[#D9D0BE] bg-[#FFFFFF] text-[#5E6B66] hover:border-[#C89B3C]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {topTags.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedTag(null);
                setVisible(PAGE);
              }}
              aria-pressed={selectedTag === null}
              className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-colors ${
                selectedTag === null
                  ? "border-[#C89B3C] bg-[#C89B3C] text-white"
                  : "border-[#D9D0BE] bg-[#FFFFFF] text-[#5E6B66] hover:border-[#C89B3C]"
              }`}
            >
              {t.allTags}
            </button>
            {topTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag((current) => (current === tag ? null : tag));
                  setVisible(PAGE);
                }}
                aria-pressed={selectedTag === tag}
                className={`rounded-full border px-3 py-1 text-[11px] font-bold transition-colors ${
                  selectedTag === tag
                    ? "border-[#C89B3C] bg-[#C89B3C] text-white"
                    : "border-[#D9D0BE] bg-[#FFFFFF] text-[#5E6B66] hover:border-[#C89B3C]"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p className="rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">
          {t.error}
        </p>
      )}

      {!error && !catalog && (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square animate-pulse rounded-2xl bg-[#E7DECB]"
            />
          ))}
        </div>
      )}

      {catalog && shown.length === 0 && (
        <p className="rounded-2xl border border-[#E3DAC8] bg-[#FFFFFF] p-6 text-center text-sm font-bold text-[#5E6B66]">
          {t.empty}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {shown.map((item, idx) => {
          const active = playing === item.id;
          const hasAudio = Boolean(item.audio);
          const shortId = item.id.slice(-6);
          const isAboveFold = idx < 5;
          const displayTitle = isAr ? item.title : item.title_en;
          const altText = displayTitle
            ? `${displayTitle} — ${
                isAr ? "ملصق واتساب مصري" : "Egyptian WhatsApp sticker"
              }`
            : `${
                isAr
                  ? hasAudio
                    ? "ملصق واتساب صوتي مصري"
                    : "ملصق واتساب مصري"
                  : hasAudio
                    ? "Egyptian WhatsApp audio sticker"
                    : "Egyptian WhatsApp sticker"
              } #${shortId}`;

          return (
            <article
              key={item.id}
              className={`group relative flex flex-col rounded-2xl border bg-[#FFFFFF] p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                active
                  ? "border-[#C89B3C] shadow-[0_0_0_3px_rgba(200,155,60,0.22)]"
                  : "border-[#E3DAC8]"
              }`}
            >
              <div className="relative aspect-square rounded-xl bg-[#FBF7EE] p-1.5">
                <span
                  className={`absolute end-2.5 top-2.5 z-10 rounded-full px-1.5 py-0.5 text-[10px] font-black text-white ${
                    hasAudio ? "bg-[#0C5A46]/85" : "bg-[#6F6049]/80"
                  }`}
                  aria-hidden="true"
                >
                  {hasAudio ? "🔊" : "🔇"}
                </span>

                {hasAudio ? (
                  <button
                    type="button"
                    onClick={() => play(item)}
                    onPointerEnter={() => preload(item)}
                    onTouchStart={() => preload(item)}
                    aria-label={
                      active ? `${t.stop} ${shortId}` : `${t.play} ${shortId}`
                    }
                    aria-pressed={active}
                    className="flex h-full w-full items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={
                        active ? `${item.id}-playing-${playToken}` : item.id
                      }
                      src={
                        active
                          ? `${baseUrl}/${item.webp}`
                          : `${baseUrl}/${item.thumb}?v=2`
                      }
                      alt={altText}
                      width={200}
                      height={200}
                      loading={active || isAboveFold ? "eager" : "lazy"}
                      fetchPriority={
                        active || isAboveFold ? "high" : "auto"
                      }
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = `${baseUrl}/${item.thumb}?v=2`;
                      }}
                      className="mx-auto max-h-full max-w-[180px] select-none object-contain drop-shadow-[0_5px_10px_rgba(8,59,46,0.18)]"
                    />
                  </button>
                ) : (
                  <div
                    aria-label={t.silent}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${baseUrl}/${item.thumb}?v=2`}
                      alt={altText}
                      width={200}
                      height={200}
                      loading={isAboveFold ? "eager" : "lazy"}
                      decoding="async"
                      className="mx-auto max-h-full max-w-[180px] select-none object-contain opacity-95 drop-shadow-[0_5px_10px_rgba(8,59,46,0.18)]"
                    />
                  </div>
                )}
              </div>

              {displayTitle ? (
                <h3
                  title={displayTitle}
                  className="mt-1.5 line-clamp-1 text-center text-[11px] font-bold text-[#083B2E]"
                >
                  {displayTitle}
                </h3>
              ) : null}

              <div className="mt-1 flex items-center justify-between gap-2 text-[10px] font-bold">
                <span dir="ltr" className="text-[#5E6B66]">
                  #{shortId}
                </span>
                <span dir="ltr" className="text-[#8A5A12]">
                  {item.dur ? `${Math.round(item.dur)}${t.secs}` : ""}
                  {item.dur && item.kb ? " · " : ""}
                  {item.kb ? `${Math.round(item.kb)}${t.kb}` : ""}
                </span>
              </div>

              <div
                className={`mt-1 text-center text-[10px] font-black ${
                  hasAudio ? "text-[#0C5A46]" : "text-[#6F6049]"
                }`}
              >
                {hasAudio
                  ? active
                    ? `◼ ${t.stop}`
                    : `▶ ${t.play}`
                  : t.silent}
              </div>

              <div className="mt-auto flex gap-1 pt-1.5">
                <a
                  href={`${baseUrl}/${item.webp}`}
                  download={`${item.id}.webp`}
                  aria-label={`${t.downloadSticker} ${shortId}`}
                  className="flex-1 rounded-lg bg-[#0C5A46] px-1.5 py-1.5 text-center text-[10px] font-black text-white transition-colors hover:bg-[#083B2E]"
                >
                  ⬇ {t.stickerDownload}
                </a>
                {hasAudio && item.audio ? (
                  <a
                    href={`${baseUrl}/${item.audio}`}
                    download={`${item.id}.mp3`}
                    aria-label={`${t.downloadAudio} ${shortId}`}
                    className="flex-1 rounded-lg bg-[#E6BE63] px-1.5 py-1.5 text-center text-[10px] font-black text-[#3A3129] transition-colors hover:bg-[#D8AD4F]"
                  >
                    ⬇ {t.audioDownload}
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length > visible && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((value) => value + PAGE)}
            className="min-h-[42px] rounded-full border border-[#0C5A46] px-6 text-sm font-black text-[#0C5A46] transition-colors hover:bg-[#0C5A46] hover:text-white"
          >
            {t.loadMore}
          </button>
        </div>
      )}

      <p className="mt-4 text-center text-xs font-medium text-[#5E6B66]">
        {isAr
          ? "دوس على الملصق تشوفه متحرك وتسمع صوته · نزّل الـWebP والـMP3 وحطهم في محرر ملصقات واتساب"
          : "Tap a sticker to see it move and hear its sound · download the WebP and MP3, then import them into the WhatsApp sticker maker"}
      </p>
    </section>
  );
}
