"use client";

import { useEffect } from "react";
import { STUDIO_CSS } from "./whatsapp-sticker-studio-v2/styles";
import { STUDIO_HTML } from "./whatsapp-sticker-studio-v2/markup";

export default function WhatsAppStickerStudioV2() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/sticker-studio-v2.js";
    script.async = false;
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STUDIO_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: STUDIO_HTML }} />
    </>
  );
}
