"use client";

import { useEffect, useMemo, useState } from "react";
import { HAJJ_RITUALS, type HajjLang } from "@/app/lib/hajj";

const STORAGE_KEY = "hajj-rituals-1448";

export default function HajjRitualsChecklist({ lang = "ar" }: { lang?: HajjLang }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved) as Record<string, boolean>);
    } catch {
      // Ignore malformed storage and start fresh.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // Storage can be unavailable in private mode; the checklist still works.
    }
  }, [checked, ready]);

  const allStepIds = useMemo(
    () => HAJJ_RITUALS.flatMap((day) => day.steps.map((step) => step.id)),
    []
  );
  const total = allStepIds.length;
  const done = allStepIds.filter((id) => checked[id]).length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
          <h2>{lang === "ar" ? "قائمة مناسك الحج" : "Hajj rites checklist"}</h2>
          <p>
            {lang === "ar"
              ? "علّم على كل خطوة أنجزتها؛ يُحفظ تقدمك في متصفحك فقط."
              : "Tick each step as you complete it; progress is saved in your browser only."}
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
            aria-label={lang === "ar" ? "تقدم قائمة المناسك" : "Hajj checklist progress"}
          >
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      <div className="hajj-ritual-days">
        {HAJJ_RITUALS.map((day) => (
          <section key={day.day} className="hajj-ritual-day">
            <div className="hajj-ritual-day-head">
              <span className="hajj-ritual-day-num">{day.day}</span>
              <div>
                <h3>{lang === "ar" ? day.ar : day.en}</h3>
                <p>
                  {day.hijri} · {day.gregorian}
                </p>
              </div>
            </div>
            <div className="hajj-ritual-steps">
              {day.steps.map((step) => (
                <label key={step.id} className={`hajj-ritual-step ${checked[step.id] ? "is-done" : ""}`}>
                  <input
                    type="checkbox"
                    checked={Boolean(checked[step.id])}
                    onChange={() => toggle(step.id)}
                  />
                  <span className="hajj-ritual-check" aria-hidden="true">✓</span>
                  <span className="hajj-ritual-copy">
                    <strong>{lang === "ar" ? step.ar : step.en}</strong>
                    <span>{lang === "ar" ? step.detailAr : step.detailEn}</span>
                  </span>
                </label>
              ))}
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
          ? "هذه قائمة عامة للتذكير والتنظيم، وليست فتوى. راجع تفاصيل المناسك مع جهة علمية موثوقة أو منظم الحملة، خصوصًا عند ترك خطوة أو وجود حالة خاصة."
          : "This is a general organisational checklist, not a fatwa. Check the details of the rites with a qualified scholar or your operator, especially if a step is missed or your case is unusual."}
      </p>
    </div>
  );
}
