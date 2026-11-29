"use client";

import { useEffect, useState } from "react";

export default function ArticleToolCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      setShow(max > 0 && root.scrollTop / max > 0.4);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#C89B3C]/30 bg-[#FBF7EE]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_rgba(8,59,46,0.14)] backdrop-blur lg:hidden">
      <p className="text-center text-[11px] font-bold text-[#5E6B66]">
        جاهز تصنع ملصقك الصوتي؟
      </p>
      <a
        href="/tools/whatsapp-audio-stickers"
        className="mt-2 flex min-h-[46px] items-center justify-center rounded-xl bg-[#0C5A46] px-4 text-xs font-black text-white"
      >
        افتح صانع ملصقات واتساب بالصوت مجاناً ←
      </a>
    </div>
  );
}
