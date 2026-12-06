"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const FALLBACK_CDN = "https://adwatak.cloud/stickers-eg";

type Sticker = {
  id: string;
  thumb: string;
  audio: string | null;
  webp: string;
  dur: number | null;
  kb: number;
};

type Catalog = {
  base?: string;
  total: number;
  with_audio: number;
  items: Sticker[];
};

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
    searchPlaceholder: "ابحث برقم الملصق…",
    filters: {
      all: "الكل",
      sound: "بالصوت بس",
      silent: "بدون صوت",
    },
    play: "تشغيل",
    stop: "إيقاف",
    silent: "بدون صوت",
    loadMore: "حمّل 60 ملصق كمان",
    empty: "مفيش نتائج مطابقة. جرّب «الكل» أو امسح البحث.",
    shuffle: "شغّل ملصق عشوائي",
    secs: "ث",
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
    searchPlaceholder: "Search by sticker number…",
    filters: {
      all: "All",
      sound: "With sound",
      silent: "No sound",
    },
    play: "Play",
    stop: "Stop",
    silent: "No sound",
    loadMore: "Load 60 more",
    empty: "No matching stickers. Try All or clear the search box.",
    shuffle: "Play a random sticker",
    secs: "s",
    stickerDownload: "WebP",
    audioDownload: "MP3",
    downloadSticker: "Download WebP sticker",
    downloadAudio: "Download MP3 audio",
  },
};

export default function EgyptianStickerLibrary({
  locale,
}: {
  locale: "ar" | "en";
}) {
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SoundFilter>("all");
  const [visible, setVisible] = useState(PAGE);
  const [playing, setPlaying] = useState<string | null>(null);
  const [playToken, setPlayToken] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    let alive = true;
    fetch(`${FALLBACK_CDN}/catalog.json`, { cache: "force-cache" })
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
      audioRef.current = null;
    };
  }, []);

  const items = catalog?.items ?? [];
  const baseUrl = (catalog?.base ?? FALLBACK_CDN).replace(/\/+$/, "");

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
      audio.onended = () =>
        setPlaying((current) => (current === item.id ? null : current));
      void audio.play().catch(() => setPlaying(null));
    },
    [playing, baseUrl]
  );

  const preload = useCallback(
    (item: Sticker) => {
      if (!item.audio || preloadedRef.current.has(item.id)) return;
      preloadedRef.current.add(item.id);
      // Warm the full animated WebP and the MP3 so the image starts moving
      // together with the sound on the first tap.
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
      if (!q) return true;
      return item.id.toLowerCase().includes(q);
    });
  }, [items, query, filter]);

  const shown = filtered.slice(0, visible);

  const countLabel = catalog
    ? query.trim() || filter !== "all"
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
          <button
            type="button"
            onClick={shuffle}
            className="min-h-[38px] rounded-full bg-[#0C5A46] px-4 text-xs font-black text-white transition-colors hover:bg-[#083B2E]"
          >
            {t.shuffle}
          </button>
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
            dir="ltr"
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
        {shown.map((item) => {
          const active = playing === item.id;
          const hasAudio = Boolean(item.audio);
          const shortId = item.id.slice(-6);

          return (
            <article
              key={item.id}
              className={`group relative flex flex-col rounded-2xl border bg-[#FFFFFF] p-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                active
                  ? "border-[#C89B3C] shadow-[0_0_0_3px_rgba(200,155,60,0.22)]"
                  : "border-[#E3DAC8]"
              }`}
            >
              <div className="relative rounded-xl bg-[#FBF7EE] p-1.5">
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
                    className="block w-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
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
                      alt={`${isAr ? "ملصق واتساب صوتي" : "WhatsApp audio sticker"} ${shortId}`}
                      width={200}
                      height={200}
                      loading={active ? "eager" : "lazy"}
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.src = `${baseUrl}/${item.thumb}?v=2`;
                      }}
                      className="mx-auto h-auto w-full max-w-[180px] select-none object-contain drop-shadow-[0_5px_10px_rgba(8,59,46,0.18)]"
                    />
                  </button>
                ) : (
                  <div aria-label={t.silent}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${baseUrl}/${item.thumb}?v=2`}
                      alt={`${isAr ? "ملصق واتساب" : "WhatsApp sticker"} ${shortId} — ${t.silent}`}
                      width={200}
                      height={200}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto h-auto w-full max-w-[180px] select-none object-contain opacity-95 drop-shadow-[0_5px_10px_rgba(8,59,46,0.18)]"
                    />
                  </div>
                )}
              </div>

              <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-bold">
                <span dir="ltr" className="text-[#083B2E]">
                  #{shortId}
                </span>
                <span dir="ltr" className="text-[#8A5A12]">
                  {item.dur ? `${Math.round(item.dur)}${t.secs}` : "—"}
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
