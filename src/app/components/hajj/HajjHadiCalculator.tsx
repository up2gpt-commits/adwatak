"use client";

import { useMemo, useState } from "react";
import {
  HAJJ_CURRENCIES,
  HADI_ANIMALS,
  formatHajjMoney,
  type HajjLang,
} from "@/app/lib/hajj";

export default function HajjHadiCalculator({ lang = "ar" }: { lang?: HajjLang }) {
  const [currency, setCurrency] = useState("SAR");
  const [animalKey, setAnimalKey] = useState<"sheep" | "cow" | "camel">("sheep");
  const [price, setPrice] = useState("");
  const [animals, setAnimals] = useState(1);
  const [pilgrims, setPilgrims] = useState(1);
  const [copied, setCopied] = useState(false);

  const animal = HADI_ANIMALS.find((item) => item.key === animalKey) ?? HADI_ANIMALS[0];
  const unitPrice = Math.max(0, Number.parseFloat(price) || 0);

  const numbers = useMemo(() => {
    const totalShares = animals * animal.shares;
    const total = unitPrice * animals;
    return {
      totalShares,
      total,
      perShare: totalShares > 0 ? total / totalShares : 0,
      perPilgrim: pilgrims > 0 ? total / pilgrims : 0,
    };
  }, [animals, animal.shares, pilgrims, unitPrice]);

  const copySummary = async () => {
    const lines = [
      lang === "ar" ? "تقدير تكلفة الهدي 1448" : "Hadi 1448 cost estimate",
      `${lang === "ar" ? "نوع الهدي" : "Animal"}: ${lang === "ar" ? animal.ar : animal.en}`,
      `${lang === "ar" ? "عدد الحيوانات" : "Animals"}: ${animals}`,
      `${lang === "ar" ? "إجمالي الحصص" : "Total shares"}: ${numbers.totalShares}`,
      `${lang === "ar" ? "سعر الحيوان" : "Price per animal"}: ${formatHajjMoney(unitPrice, currency, lang)}`,
      `${lang === "ar" ? "الإجمالي" : "Total"}: ${formatHajjMoney(numbers.total, currency, lang)}`,
      `${lang === "ar" ? "تكلفة الحصة" : "Cost per share"}: ${formatHajjMoney(numbers.perShare, currency, lang)}`,
      lang === "ar"
        ? "تقدير مالي فقط وليس فتوى؛ راجع الجهة العلمية والمنظم."
        : "A cost estimate only, not a fatwa; check with a scholar and your operator.",
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setAnimalKey("sheep");
    setPrice("");
    setAnimals(1);
    setPilgrims(1);
    setCurrency("SAR");
    setCopied(false);
  };

  const shareShortfall = pilgrims > numbers.totalShares;

  return (
    <div className="hajj-calc-card">
      <div className="hajj-calc-top">
        <div>
          <label htmlFor="hadi-animal" className="hajj-field-label">
            {lang === "ar" ? "نوع الهدي" : "Animal type"}
          </label>
          <select
            id="hadi-animal"
            value={animalKey}
            onChange={(event) => setAnimalKey(event.target.value as typeof animalKey)}
            className="hajj-input"
          >
            {HADI_ANIMALS.map((item) => (
              <option key={item.key} value={item.key}>
                {lang === "ar" ? item.ar : item.en} — {item.shares} {lang === "ar" ? "حصة" : "share(s)"}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hadi-currency" className="hajj-field-label">
            {lang === "ar" ? "العملة" : "Currency"}
          </label>
          <select
            id="hadi-currency"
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
        {lang === "ar" ? animal.noteAr : animal.noteEn}
      </p>

      <div className="hajj-cost-grid">
        <div>
          <label htmlFor="hadi-price" className="hajj-field-label">
            {lang === "ar" ? "سعر الحيوان الواحد" : "Price per animal"}
          </label>
          <input
            id="hadi-price"
            type="number"
            min={0}
            step={1}
            inputMode="decimal"
            placeholder="0"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="hajj-input"
          />
          <p className="hajj-field-hint">
            {lang === "ar" ? "أدخل السعر الفعلي أو التقديري من المورد." : "Enter the actual or estimated supplier price."}
          </p>
        </div>
        <div>
          <label htmlFor="hadi-animals" className="hajj-field-label">
            {lang === "ar" ? "عدد الحيوانات" : "Number of animals"}
          </label>
          <input
            id="hadi-animals"
            type="number"
            min={1}
            max={100}
            inputMode="numeric"
            value={animals}
            onChange={(event) =>
              setAnimals(Math.min(100, Math.max(1, Number.parseInt(event.target.value) || 1)))
            }
            className="hajj-input"
          />
          <p className="hajj-field-hint">
            {lang === "ar" ? "عدد الحيوانات التي تشتريها للمجموعة." : "How many animals you are buying for the group."}
          </p>
        </div>
        <div>
          <label htmlFor="hadi-pilgrims" className="hajj-field-label">
            {lang === "ar" ? "عدد الحجاج المشاركين" : "Pilgrims sharing"}
          </label>
          <input
            id="hadi-pilgrims"
            type="number"
            min={1}
            max={700}
            inputMode="numeric"
            value={pilgrims}
            onChange={(event) =>
              setPilgrims(Math.min(700, Math.max(1, Number.parseInt(event.target.value) || 1)))
            }
            className="hajj-input"
          />
          <p className="hajj-field-hint">
            {lang === "ar" ? "عدد من ستوزع عليهم التكلفة." : "How many people will share the cost."}
          </p>
        </div>
        <div>
          <span className="hajj-field-label">{lang === "ar" ? "إجمالي الحصص" : "Total shares"}</span>
          <div className="hajj-static-value">{numbers.totalShares}</div>
          <p className="hajj-field-hint">
            {lang === "ar"
              ? `كل ${lang === "ar" ? animal.ar : animal.en} = ${animal.shares} حصة.`
              : `Each ${animal.en} = ${animal.shares} share(s).`}
          </p>
        </div>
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
            <p className="hajj-result-kicker">{lang === "ar" ? "إجمالي تكلفة الهدي" : "Total Hadi cost"}</p>
            <p className="hajj-result-total">{formatHajjMoney(numbers.total, currency, lang)}</p>
          </div>
          <div className="hajj-result-side">
            <p>
              {lang === "ar" ? "تكلفة الحصة" : "Per share"}:{" "}
              <strong>{formatHajjMoney(numbers.perShare, currency, lang)}</strong>
            </p>
            <p>
              {lang === "ar" ? "للمشارك الواحد" : "Per pilgrim"}:{" "}
              <strong>{formatHajjMoney(numbers.perPilgrim, currency, lang)}</strong>
            </p>
          </div>
        </div>

        {shareShortfall && (
          <p className="hajj-shortfall">
            {lang === "ar"
              ? `تنبيه: عدد الحصص (${numbers.totalShares}) أقل من عدد الحجاج (${pilgrims}). زد عدد الحيوانات أو راجع توزيع الحصص.`
              : `Note: total shares (${numbers.totalShares}) are fewer than the pilgrims (${pilgrims}). Add animals or review the share allocation.`}
          </p>
        )}

        <p className="hajj-disclaimer">
          {lang === "ar"
            ? "هذه الحاسبة لتقدير التكلفة فقط وليست فتوى. تحقق من نوع الهدي وحكمه وتكلفة الذبح والتوزيع مع جهة علمية ومورد موثوق."
            : "This calculator estimates cost only and is not a fatwa. Verify the type and ruling of Hadi, plus slaughter and distribution costs, with a qualified scholar and a trusted supplier."}
        </p>
      </div>
    </div>
  );
}
