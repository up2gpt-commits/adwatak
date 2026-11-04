"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { buildQrPayload, type QrFields, type QrType } from "../lib/qr-payload";

type Lang = "ar" | "en";
type EcLevel = "L" | "M" | "Q" | "H";

const LABELS = {
  ar: {
    type: "نوع المحتوى",
    text: "نص",
    url: "رابط URL",
    phone: "هاتف",
    sms: "رسالة SMS",
    wifi: "واي فاي",
    vcard: "vCard",
    whatsapp: "واتساب",
    content: "المحتوى",
    urlPlaceholder: "https://example.com",
    phonePlaceholder: "966501234567",
    message: "الرسالة",
    messagePlaceholder: "اكتب رسالتك هنا...",
    ssid: "اسم الشبكة (SSID)",
    password: "كلمة سر الشبكة",
    encryption: "نوع التشفير",
    name: "الاسم",
    email: "البريد الإلكتروني",
    org: "الجهة أو الشركة",
    size: "حجم QR (بكسل)",
    ec: "مستوى تصحيح الأخطاء",
    ecHint: "L 7% · M 15% · Q 25% · H 30% — الأعلى يتحمل تلفًا أكثر لكنه أكبر",
    generate: "إنشاء QR Code",
    png: "تحميل PNG",
    svg: "تحميل SVG",
    scan: "امسح لعرض",
    error: "أكمل الحقول المطلوبة أولًا.",
    failed: "فشل إنشاء QR Code. جرّب نصًا أقصر.",
    empty: "من فضلك أدخل المحتوى المطلوب.",
  },
  en: {
    type: "Content type",
    text: "Text",
    url: "URL",
    phone: "Phone",
    sms: "SMS",
    wifi: "Wi-Fi",
    vcard: "vCard",
    whatsapp: "WhatsApp",
    content: "Content",
    urlPlaceholder: "https://example.com",
    phonePlaceholder: "15551234567",
    message: "Message",
    messagePlaceholder: "Write your message...",
    ssid: "Network name (SSID)",
    password: "Network password",
    encryption: "Encryption",
    name: "Name",
    email: "Email",
    org: "Organization",
    size: "QR size (px)",
    ec: "Error correction",
    ecHint: "L 7% · M 15% · Q 25% · H 30% — higher survives more damage but is larger",
    generate: "Generate QR Code",
    png: "Download PNG",
    svg: "Download SVG",
    scan: "Scan to open",
    error: "Fill in the required fields first.",
    failed: "Failed to generate QR code. Try a shorter text.",
    empty: "Please enter the required content.",
  },
} as const;

export default function QrGenerator({ lang }: { lang: Lang }) {
  const t = LABELS[lang];
  const [type, setType] = useState<QrType>("url");
  const [fields, setFields] = useState<QrFields>({
    text: "",
    url: "https://adwatak.cloud",
    phone: "",
    message: "",
    ssid: "",
    password: "",
    encryption: "WPA",
    name: "",
    email: "",
    org: "",
  });
  const [size, setSize] = useState("300");
  const [ec, setEc] = useState<EcLevel>("M");
  const [result, setResult] = useState<{ png: string; svg: string; payload: string } | null>(null);
  const [error, setError] = useState("");

  const set = (key: keyof QrFields, value: string) =>
    setFields((prev) => ({ ...prev, [key]: value }));

  async function generate() {
    const payload = buildQrPayload(type, fields);
    if (!payload.trim()) {
      setError(t.empty);
      setResult(null);
      return;
    }
    setError("");
    try {
      const options = {
        width: parseInt(size),
        margin: 2,
        color: { dark: "#000000", light: "#ffffff" },
        errorCorrectionLevel: ec,
      };
      const png = await QRCode.toDataURL(payload, options);
      const svg = await QRCode.toString(payload, { ...options, type: "svg" });
      setResult({ png, svg, payload });
    } catch {
      setError(t.failed);
      setResult(null);
    }
  }

  function downloadSvg() {
    if (!result) return;
    const blob = new Blob([result.svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "qrcode.svg";
    a.click();
    URL.revokeObjectURL(url);
  }

  const inputClass =
    "w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none dark:bg-gray-700 dark:border-gray-600 dark:text-white";
  const labelClass = "block text-sm font-semibold text-gray-700 mb-1.5 dark:text-gray-300";

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6 dark:bg-gray-800 dark:border-gray-700">
      <h1 className="text-2xl font-extrabold mb-1 dark:text-white">
        {lang === "ar" ? "🔳 مولد QR Code" : "📱 QR Code Generator"}
      </h1>
      <p className="text-sm text-gray-500 mb-6 dark:text-gray-400">
        {lang === "ar"
          ? "أنشئ QR Code لنص أو رابط أو هاتف أو واي فاي أو vCard"
          : "Generate QR codes for text, URLs, phone, Wi-Fi, vCard and more"}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={labelClass}>{t.type}</label>
          <select value={type} onChange={(e) => setType(e.target.value as QrType)} className={inputClass}>
            <option value="text">{t.text}</option>
            <option value="url">{t.url}</option>
            <option value="phone">{t.phone}</option>
            <option value="sms">{t.sms}</option>
            <option value="wifi">{t.wifi}</option>
            <option value="vcard">{t.vcard}</option>
            <option value="whatsapp">{t.whatsapp}</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>{t.ec}</label>
          <select value={ec} onChange={(e) => setEc(e.target.value as EcLevel)} className={inputClass}>
            <option value="L">L — 7%</option>
            <option value="M">M — 15%</option>
            <option value="Q">Q — 25%</option>
            <option value="H">H — 30%</option>
          </select>
          <p className="text-xs text-gray-400 mt-1">{t.ecHint}</p>
        </div>
      </div>

      {type === "text" && (
        <div className="mb-4">
          <label className={labelClass}>{t.content}</label>
          <textarea value={fields.text ?? ""} onChange={(e) => set("text", e.target.value)} className={inputClass} rows={3} />
        </div>
      )}

      {type === "url" && (
        <div className="mb-4">
          <label className={labelClass}>{t.url}</label>
          <input value={fields.url ?? ""} onChange={(e) => set("url", e.target.value)} placeholder={t.urlPlaceholder} className={inputClass} />
        </div>
      )}

      {(type === "phone" || type === "sms" || type === "whatsapp") && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>{t.phone}</label>
            <input value={fields.phone ?? ""} onChange={(e) => set("phone", e.target.value)} placeholder={t.phonePlaceholder} className={inputClass} />
          </div>
          {(type === "sms" || type === "whatsapp") && (
            <div>
              <label className={labelClass}>{t.message}</label>
              <input value={fields.message ?? ""} onChange={(e) => set("message", e.target.value)} placeholder={t.messagePlaceholder} className={inputClass} />
            </div>
          )}
        </div>
      )}

      {type === "wifi" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>{t.ssid}</label>
            <input value={fields.ssid ?? ""} onChange={(e) => set("ssid", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.password}</label>
            <input value={fields.password ?? ""} onChange={(e) => set("password", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.encryption}</label>
            <select value={fields.encryption ?? "WPA"} onChange={(e) => set("encryption", e.target.value)} className={inputClass}>
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Open (no password)</option>
            </select>
          </div>
        </div>
      )}

      {type === "vcard" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className={labelClass}>{t.name}</label>
            <input value={fields.name ?? ""} onChange={(e) => set("name", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.phone}</label>
            <input value={fields.phone ?? ""} onChange={(e) => set("phone", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.email}</label>
            <input value={fields.email ?? ""} onChange={(e) => set("email", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t.org}</label>
            <input value={fields.org ?? ""} onChange={(e) => set("org", e.target.value)} className={inputClass} />
          </div>
        </div>
      )}

      <div className="mb-4">
        <label className={labelClass}>{t.size}</label>
        <select value={size} onChange={(e) => setSize(e.target.value)} className={inputClass}>
          <option value="150">{lang === "ar" ? "صغير (150×150)" : "Small (150×150)"}</option>
          <option value="200">{lang === "ar" ? "متوسط (200×200)" : "Medium (200×200)"}</option>
          <option value="300">{lang === "ar" ? "كبير (300×300)" : "Large (300×300)"}</option>
          <option value="500">{lang === "ar" ? "كبير جداً (500×500)" : "Extra large (500×500)"}</option>
        </select>
      </div>

      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

      <button
        onClick={generate}
        className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
      >
        {t.generate}
      </button>

      {result && (
        <div className="mt-6 bg-gray-50 rounded-xl p-5 text-center border border-gray-200 dark:bg-gray-700 dark:border-gray-600">
          <img src={result.png} alt="QR Code" className="inline-block max-w-full" />
          <p className="text-xs text-gray-500 mt-2 dark:text-gray-300 break-all">
            {t.scan}: {result.payload}
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-3">
            <a
              href={result.png}
              download="qrcode.png"
              className="inline-block bg-blue-600 text-white font-bold px-6 py-2 rounded-xl no-underline text-sm hover:bg-blue-700 transition-colors"
            >
              {t.png}
            </a>
            <button
              onClick={downloadSvg}
              className="inline-block bg-gray-600 text-white font-bold px-6 py-2 rounded-xl text-sm cursor-pointer hover:bg-gray-700 transition-colors border-none"
            >
              {t.svg}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
