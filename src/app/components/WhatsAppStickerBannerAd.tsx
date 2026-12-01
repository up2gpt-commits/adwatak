"use client";

import { useEffect } from "react";

const SCRIPT_SRC = "https://data527.click/js/responsive.js";
const BANNER_CLASS = "n6bc7ecda1b";

declare global {
  interface Window {
    affilistStart?: () => void;
  }
}

/**
 * 300x250 banner mounted only on the WhatsApp audio-stickers tool pages.
 *
 * The network script boots itself on window "load", which has already fired by
 * the time React injects it, so affilistStart() is called manually once the
 * script is ready — otherwise the <ins> stays empty.
 */
export default function WhatsAppStickerBannerAd() {
  useEffect(() => {
    const start = () => {
      if (typeof window.affilistStart === "function") window.affilistStart();
    };

    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      start();
      return;
    }

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.addEventListener("load", start);
    document.body.appendChild(script);
  }, []);

  return (
    <div className="my-8 flex w-full justify-center">
      <ins
        className={BANNER_CLASS}
        style={{ display: "inline-block", width: 300, height: 250 }}
        data-width="300"
        data-height="250"
        data-domain="//data527.click"
        data-affquery="/4a8283cfb9ff86a7dbe6/6bc7ecda1b/?placementName=default"
      />
    </div>
  );
}
