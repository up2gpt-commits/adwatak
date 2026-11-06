"use client";

import { useEffect, useMemo, useState } from "react";
import { HAJJ_PACKING, type HajjLang } from "@/app/lib/hajj";

const STORAGE_KEY = "hajj-packing-1448";

export default function HajjPackingChecklist({ lang = "ar" }: { lang?: HajjLang }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved) as Record<string, boolean>);
    } catch {
      // Start fresh if storage is unavailable or malformed.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Private mode may block storage; the checklist still works.
    }
  }, [checked, ready]);

  const ids = useMemo(
    () =>
      HAJJ_PACKING.flatMap((category) =>
        category.items.map((_, index) => `${category.key}-${index}`)
      ),
    []
  );
  const total = ids.length;
  const done = ids.filter((id) => checked[id]).length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const reset = () => {
    setChecked({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <div className="hajj-checklist-card">
      <div className="hajj-checklist-top">
        <div>
          <h2>{lang === "ar" ? "قائمة تجهيزات الحاج" : "Hajj packing checklist"}</h2>
          <p>
            {lang === "ar"
              ? "علّم على كل شيء جهزته؛ يُحفظ تقدمك في متصفحك فقط."
              : "Tick each item as you pack; progress is saved in your browser only."}
          </p>
        </div>
        <div className="hajj-progress-wrap">
          <div className="hajj-progress-label">
            <span>{lang === "ar" ? "التقدم" : "Progress"}</span>
            <strong>{done}/{total} · {percent}%</strong>
          </div>
          <div
            className="hajj-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label={lang === "ar" ? "تقدم قائمة التجهيزات" : "Packing checklist progress"}
          >
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      <div className="hajj-ritual-days">
        {HAJJ_PACKING.map((category) => (
          <section key={category.key} className="hajj-ritual-day">
            <div className="hajj-ritual-day-head">
              <span className="hajj-ritual-day-num" aria-hidden="true">{category.icon}</span>
              <div>
                <h3>{lang === "ar" ? category.ar : category.en}</h3>
                <p>{category.items.length} {lang === "ar" ? "عنصرًا" : "items"}</p>
              </div>
            </div>
            <div className="hajj-ritual-steps">
              {category.items.map((item, index) => {
                const id = `${category.key}-${index}`;
                return (
                  <label key={id} className={`hajj-ritual-step ${checked[id] ? "is-done" : ""}`}>
                    <input
                      type="checkbox"
                      checked={Boolean(checked[id])}
                      onChange={() => toggle(id)}
                    />
                    <span className="hajj-ritual-check" aria-hidden="true">✓</span>
                    <span className="hajj-ritual-copy">
                      <strong>{lang === "ar" ? item.ar : item.en}</strong>
                    </span>
                  </label>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="hajj-checklist-actions hajj-no-print">
        <button type="button" className="hajj-btn hajj-btn-primary" onClick={() => window.print()}>
          {lang === "ar" ? "طباعة القائمة" : "Print checklist"}
        </button>
        <button type="button" className="hajj-btn hajj-btn-ghost" onClick={reset}>
          {lang === "ar" ? "إعادة تعيين" : "Reset"}
        </button>
      </div>

      <p className="hajj-disclaimer hajj-disclaimer-light">
        {lang === "ar"
          ? "عدّل القائمة حسب الطقس وتعليمات شركة الطيران والمنظم وحالتك الصحية. هذه قائمة تنظيمية وليست نصيحة طبية."
          : "Adjust the list for the weather, airline rules, your operator, and your health needs. This is an organisational list, not medical advice."}
      </p>
    </div>
  );
}
