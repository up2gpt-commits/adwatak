"use client";

import { useEffect } from "react";
import { STUDIO_CSS } from "./whatsapp-sticker-studio-v2/styles";
import { STUDIO_HTML } from "./whatsapp-sticker-studio-v2/markup";
import { STUDIO_HTML_EN } from "./whatsapp-sticker-studio-v2/markup-en";
import type { StickerLocale } from "@/app/lib/whatsapp-audio-stickers/types";

export default function WhatsAppStickerStudioV2({
  locale = "ar",
}: {
  locale?: StickerLocale;
}) {
  const isArabic = locale === "ar";

  useEffect(() => {
    const root = document.getElementById("waStkApp");
    if (root) {
      root.removeAttribute("data-wa-init");
    }
    const script = document.createElement("script");
    script.src = isArabic
      ? "/sticker-studio-v2.js?v=2.2"
      : "/sticker-studio-v2-en.js?v=2.2";
    script.async = false;
    document.body.appendChild(script);
    return () => {
      script.remove();
      const el = document.getElementById("waStkApp");
      if (el) el.removeAttribute("data-wa-init");
    };
  }, [isArabic]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STUDIO_CSS }} />
      <div
        dangerouslySetInnerHTML={{
          __html: isArabic ? STUDIO_HTML : STUDIO_HTML_EN,
        }}
      />
    </>
  );
}
