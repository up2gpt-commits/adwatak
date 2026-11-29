"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { READY_COPY, READY_STICKERS } from "../lib/whatsapp-audio-stickers/readyStickers";
import type { StickerLocale } from "../lib/whatsapp-audio-stickers/types";

export default function ReadyVoiceStickers({ locale }: { locale: StickerLocale }) {
  const t = READY_COPY[locale];
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stickers = useMemo(() => READY_STICKERS, []);
  const withSound = useMemo(() => stickers.filter((s) => s.ogg).length, [stickers]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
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
    setPlayingId(id);
  };

  return (
    <section className="mt-10" aria-labelledby="ready-stickers-title">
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

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {stickers.map((sticker) => {
          const active = playingId === sticker.id;
          return (
            <div
              key={sticker.id}
              className={`group relative rounded-2xl border bg-white p-2 transition-colors ${
                active ? "border-[#C89B3C] shadow-[0_0_0_3px_rgba(200,155,60,0.15)]" : "border-[#E3DAC8]"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(sticker.id, sticker.ogg)}
                aria-label={active ? t.stop : t.play}
                className="block w-full rounded-xl bg-[#FBF7EE] p-1"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sticker.webp}
                  alt=""
                  loading="lazy"
                  width={512}
                  height={512}
                  className="mx-auto h-auto w-full max-w-[112px] select-none"
                />
                <span
                  className={`mt-1 block text-center text-[10px] font-black ${
                    sticker.ogg ? "text-[#0C5A46]" : "text-[#A79B84]"
                  }`}
                >
                  {sticker.ogg ? (active ? "◼ " + t.stop : "🔊 " + t.play) : t.silent}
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
                {sticker.ogg ? (
                  <a
                    href={sticker.ogg}
                    download={`${sticker.id}.ogg`}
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
    </section>
  );
}
