"use client";

import { useMemo, useState } from "react";
import {
  HAJJ_COST_FIELDS,
  HAJJ_CURRENCIES,
  formatHajjMoney,
  type HajjLang,
} from "@/app/lib/hajj";

type Amounts = Record<string, string>;

const initialAmounts: Amounts = Object.fromEntries(
  HAJJ_COST_FIELDS.map((field) => [field.key, ""])
);

export default function HajjCostCalculator({ lang = "ar" }: { lang?: HajjLang }) {
  const [currency, setCurrency] = useState("SAR");
  const [travelers, setTravelers] = useState(1);
  const [amounts, setAmounts] = useState<Amounts>(initialAmounts);
  const [copied, setCopied] = useState(false);

  const values = useMemo(
    () =>
      HAJJ_COST_FIELDS.map((field) => ({
        ...field,
        value: Math.max(0, Number.parseFloat(amounts[field.key] || "0") || 0),
      })),
    [amounts]
  );

  const totalPerPerson = values.reduce((sum, field) => sum + field.value, 0);
  const total = totalPerPerson * travelers;
  const breakdown = values.filter((field) => field.value > 0);

  const updateAmount = (key: string, value: string) => {
    setAmounts((prev) => ({ ...prev, [key]: value }));
    setCopied(false);
  };

  const reset = () => {
    setAmounts(initialAmounts);
    setTravelers(1);
    setCurrency("SAR");
    setCopied(false);
  };

  const copySummary = async () => {
    const title =
      lang === "ar" ? "تقدير تكلفة الحج 1448" : "Hajj 1448 cost estimate";
    const lines = [
      title,
      `${lang === "ar" ? "عدد الحجاج" : "Pilgrims"}: ${travelers}`,
      `${lang === "ar" ? "العملة" : "Currency"}: ${currency}`,
      ...breakdown.map(
        (field) =>
          `${lang === "ar" ? field.ar : field.en}: ${formatHajjMoney(field.value, currency, lang)}`
      ),
      `${lang === "ar" ? "الإجمالي للحاج الواحد" : "Per pilgrim"}: ${formatHajjMoney(totalPerPerson, currency, lang)}`,
      `${lang === "ar" ? "الإجمالي للجميع" : "Group total"}: ${formatHajjMoney(total, currency, lang)}`,
      lang === "ar"
        ? "تقديرات قابلة للتعديل وليست أسعارًا رسمية."
        : "Editable estimates, not official prices.",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="hajj-calc-card">
      <div className="hajj-calc-top">
        <div>
          <label htmlFor="hajj-travelers" className="hajj-field-label">
            {lang === "ar" ? "عدد الحجاج" : "Number of pilgrims"}
          </label>
          <input
            id="hajj-travelers"
            type="number"
            min={1}
            max={20}
            inputMode="numeric"
            value={travelers}
            onChange={(event) =>
              setTravelers(Math.min(20, Math.max(1, Number.parseInt(event.target.value) || 1)))
            }
            className="hajj-input"
          />
        </div>
        <div>
          <label htmlFor="hajj-currency" className="hajj-field-label">
            {lang === "ar" ? "العملة" : "Currency"}
          </label>
          <select
            id="hajj-currency"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            className="hajj-input"
          >
            {HAJJ_CURRENCIES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code} — {lang === "ar" ? item.ar : item.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="hajj-calc-hint">
        {lang === "ar"
          ? "أدخل التكلفة الإجمالية لكل حاج في كل بند. المبالغ تقديرية وقابلة للتعديل."
          : "Enter the total cost per pilgrim for each item. All amounts are editable estimates."}
      </p>

      <div className="hajj-cost-grid">
        {HAJJ_COST_FIELDS.map((field) => (
          <div key={field.key}>
            <label htmlFor={`hajj-cost-${field.key}`} className="hajj-field-label">
              {lang === "ar" ? field.ar : field.en}
            </label>
            <input
              id={`hajj-cost-${field.key}`}
              type="number"
              min={0}
              step={1}
              inputMode="decimal"
              placeholder="0"
              value={amounts[field.key]}
              onChange={(event) => updateAmount(field.key, event.target.value)}
              className="hajj-input"
              aria-describedby={`hajj-hint-${field.key}`}
            />
            <p id={`hajj-hint-${field.key}`} className="hajj-field-hint">
              {lang === "ar" ? field.hintAr : field.hintEn}
            </p>
          </div>
        ))}
      </div>

      <div className="hajj-calc-actions hajj-no-print">
        <button type="button" className="hajj-btn hajj-btn-primary" onClick={copySummary}>
          {copied
            ? lang === "ar" ? "تم النسخ ✓" : "Copied ✓"
            : lang === "ar" ? "نسخ الملخص" : "Copy summary"}
        </button>
        <button type="button" className="hajj-btn hajj-btn-ghost" onClick={() => window.print()}>
          {lang === "ar" ? "طباعة" : "Print"}
        </button>
        <button type="button" className="hajj-btn hajj-btn-ghost" onClick={reset}>
          {lang === "ar" ? "إعادة تعيين" : "Reset"}
        </button>
      </div>

      <div className="hajj-result" aria-live="polite">
        <div className="hajj-result-head">
          <div>
            <p className="hajj-result-kicker">
              {lang === "ar" ? "الإجمالي التقديري" : "Estimated total"}
            </p>
            <p className="hajj-result-total">{formatHajjMoney(total, currency, lang)}</p>
          </div>
          <div className="hajj-result-side">
            <p>
              {lang === "ar" ? "للحاج الواحد" : "Per pilgrim"}:{" "}
              <strong>{formatHajjMoney(totalPerPerson, currency, lang)}</strong>
            </p>
            <p>
              {lang === "ar" ? "عدد الحجاج" : "Pilgrims"}: <strong>{travelers}</strong>
            </p>
          </div>
        </div>

        {breakdown.length > 0 ? (
          <div className="hajj-breakdown">
            {breakdown.map((field) => {
              const percent = totalPerPerson > 0 ? (field.value / totalPerPerson) * 100 : 0;
              return (
                <div key={field.key} className="hajj-breakdown-row">
                  <div className="hajj-breakdown-head">
                    <span>{lang === "ar" ? field.ar : field.en}</span>
                    <span>{formatHajjMoney(field.value * travelers, currency, lang)}</span>
                  </div>
                  <div className="hajj-bar" aria-hidden="true">
                    <span style={{ width: `${Math.min(100, percent)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="hajj-result-empty">
            {lang === "ar"
              ? "ابدأ بإدخال تكلفة بند واحد على الأقل لعرض التقدير."
              : "Enter at least one cost item to see the estimate."}
          </p>
        )}

        <p className="hajj-disclaimer">
          {lang === "ar"
            ? "هذه الحاسبة أداة تقدير فقط. تحقق من أسعار وكالة الحج والجهات الرسمية قبل اتخاذ أي قرار مالي."
            : "This calculator is an estimation tool only. Verify prices with your Hajj operator and official sources before making financial decisions."}
        </p>
      </div>
    </div>
  );
}
