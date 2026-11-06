"use client";

import { useEffect, useState } from "react";
import type { HajjLang } from "@/app/lib/hajj";

const STORAGE_KEY = "hajj-talbiyah-count";
const GOAL = 100;

export default function TalbiyahCounter({ lang = "ar" }: { lang?: HajjLang }) {
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = Number.parseInt(window.localStorage.getItem(STORAGE_KEY) || "0", 10);
      setCount(Number.isFinite(saved) && saved > 0 ? saved : 0);
    } catch {
      // Start from zero if storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(count));
    } catch {
      // The counter still works without storage.
    }
  }, [count, ready]);

  const add = (amount: number) => setCount((value) => Math.max(0, value + amount));
  const percent = Math.min(100, Math.round((count / GOAL) * 100));

  return (
    <div className="talbiyah-card">
      <div className="talbiyah-text" dir="rtl" lang="ar">
        <p>
          لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ،
          إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ
        </p>
        {lang === "en" && (
          <p className="talbiyah-translation">
            Here I am, O Allah, here I am. Here I am, You have no partner, here I am.
            Verily all praise, grace, and sovereignty belong to You. You have no partner.
          </p>
        )}
      </div>

      <div className="talbiyah-display" aria-live="polite">
        <span className="talbiyah-count">{count}</span>
        <span className="talbiyah-label">{lang === "ar" ? "مرة" : "times"}</span>
      </div>

      <div className="hajj-progress-wrap talbiyah-progress">
        <div className="hajj-progress-label">
          <span>{lang === "ar" ? "الهدف" : "Goal"}</span>
          <strong>{count}/{GOAL} · {percent}%</strong>
        </div>
        <div
          className="hajj-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label={lang === "ar" ? "تقدم التلبية" : "Talbiyah progress"}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="talbiyah-actions">
        <button type="button" className="hajj-btn hajj-btn-primary" onClick={() => add(1)}>
          +1
        </button>
        <button type="button" className="hajj-btn hajj-btn-gold" onClick={() => add(10)}>
          +10
        </button>
        <button type="button" className="hajj-btn hajj-btn-ghost" onClick={() => add(-1)}>
          −1
        </button>
        <button type="button" className="hajj-btn hajj-btn-ghost" onClick={() => setCount(0)}>
          {lang === "ar" ? "إعادة تعيين" : "Reset"}
        </button>
      </div>

      <p className="hajj-disclaimer hajj-disclaimer-light">
        {lang === "ar"
          ? "العداد أداة تنظيمية للتذكير، وليس بديلًا عن التلبية نفسها. يُحفظ العدد في متصفحك فقط."
          : "This counter is a reminder tool, not a substitute for reciting the Talbiyah. The count is saved in your browser only."}
      </p>
    </div>
  );
}
