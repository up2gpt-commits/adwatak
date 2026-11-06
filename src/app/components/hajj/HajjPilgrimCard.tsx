"use client";

import { useEffect, useState } from "react";
import type { HajjLang } from "@/app/lib/hajj";

const STORAGE_KEY = "hajj-pilgrim-card";

type CardData = {
  name: string;
  group: string;
  phone: string;
  emergency: string;
  hotel: string;
  room: string;
  camp: string;
  tent: string;
  notes: string;
};

const EMPTY: CardData = {
  name: "",
  group: "",
  phone: "",
  emergency: "",
  hotel: "",
  room: "",
  camp: "",
  tent: "",
  notes: "",
};

export default function HajjPilgrimCard({ lang = "ar" }: { lang?: HajjLang }) {
  const [data, setData] = useState<CardData>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setData({ ...EMPTY, ...(JSON.parse(saved) as Partial<CardData>) });
    } catch {
      // Start empty if storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // The card still works without storage.
    }
  }, [data, ready]);

  const update = (key: keyof CardData, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => {
    setData(EMPTY);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const fields: { key: keyof CardData; ar: string; en: string }[] = [
    { key: "name", ar: "اسم الحاج", en: "Pilgrim name" },
    { key: "group", ar: "اسم الحملة / رقم المجموعة", en: "Group / operator" },
    { key: "phone", ar: "رقم الهاتف", en: "Phone number" },
    { key: "emergency", ar: "هاتف الطوارئ / المرافق", en: "Emergency / companion phone" },
    { key: "hotel", ar: "الفندق في مكة", en: "Makkah hotel" },
    { key: "room", ar: "رقم الغرفة", en: "Room number" },
    { key: "camp", ar: "مخيم منى", en: "Mina camp" },
    { key: "tent", ar: "رقم الخيمة", en: "Tent number" },
  ];

  return (
    <div className="hajj-pilgrim-layout">
      <div className="hajj-pilgrim-form hajj-no-print">
        <h2>{lang === "ar" ? "بيانات الحاج" : "Pilgrim details"}</h2>
        <p className="hajj-field-hint">
          {lang === "ar"
            ? "تُحفظ البيانات في متصفحك فقط. املأها ثم اطبع البطاقة وضعها في محفظتك."
            : "Data is saved in your browser only. Fill it in, print the card, and keep it in your wallet."}
        </p>
        <div className="hajj-pilgrim-fields">
          {fields.map((field) => (
            <div key={field.key}>
              <label htmlFor={`pilgrim-${field.key}`} className="hajj-field-label">
                {lang === "ar" ? field.ar : field.en}
              </label>
              <input
                id={`pilgrim-${field.key}`}
                type="text"
                value={data[field.key]}
                onChange={(event) => update(field.key, event.target.value)}
                className="hajj-input"
                autoComplete="off"
              />
            </div>
          ))}
          <div className="hajj-pilgrim-notes">
            <label htmlFor="pilgrim-notes" className="hajj-field-label">
              {lang === "ar" ? "ملاحظات طبية / حساسية" : "Medical notes / allergies"}
            </label>
            <textarea
              id="pilgrim-notes"
              value={data.notes}
              onChange={(event) => update("notes", event.target.value)}
              className="hajj-input"
              rows={3}
            />
          </div>
        </div>
        <div className="hajj-checklist-actions">
          <button type="button" className="hajj-btn hajj-btn-primary" onClick={() => window.print()}>
            {lang === "ar" ? "طباعة البطاقة" : "Print card"}
          </button>
          <button type="button" className="hajj-btn hajj-btn-ghost" onClick={reset}>
            {lang === "ar" ? "إعادة تعيين" : "Reset"}
          </button>
        </div>
      </div>

      <div className="hajj-pilgrim-card" id="pilgrim-card-print">
        <div className="hajj-pilgrim-card-head">
          <span className="hajj-pilgrim-card-logo">🕋</span>
          <div>
            <strong>{lang === "ar" ? "بطاقة معلومات الحاج" : "Pilgrim information card"}</strong>
            <span>{lang === "ar" ? "الحج 1448 / 2027" : "Hajj 1448 / 2027"}</span>
          </div>
        </div>
        <div className="hajj-pilgrim-card-body">
          <div className="hajj-pilgrim-card-name">
            <span>{lang === "ar" ? "الاسم" : "Name"}</span>
            <strong>{data.name || (lang === "ar" ? "—" : "—")}</strong>
          </div>
          <div className="hajj-pilgrim-card-grid">
            {fields.slice(1).map((field) => (
              <div key={field.key}>
                <span>{lang === "ar" ? field.ar : field.en}</span>
                <strong>{data[field.key] || "—"}</strong>
              </div>
            ))}
          </div>
          <div className="hajj-pilgrim-card-notes">
            <span>{lang === "ar" ? "ملاحظات" : "Notes"}</span>
            <strong>{data.notes || "—"}</strong>
          </div>
        </div>
        <div className="hajj-pilgrim-card-foot">
          {lang === "ar" ? "احتفظ بالبطاقة معك — لا تشارك بياناتك علنًا" : "Keep this card with you — do not share your data publicly"}
        </div>
      </div>
    </div>
  );
}
