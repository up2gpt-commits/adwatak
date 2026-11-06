"use client";

import { useEffect, useMemo, useState } from "react";
import { HAJJ_DATES, HAJJ_TARGET_ISO, type HajjLang } from "@/app/lib/hajj";

function remainingParts(target: number, now: number) {
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, done: diff === 0 };
}

function downloadCalendar(lang: HajjLang) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Adwatak//Hajj 1448//AR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    lang === "ar" ? "X-WR-CALNAME:مواعيد الحج 1448" : "X-WR-CALNAME:Hajj 1448 dates",
  ];
  for (const event of HAJJ_DATES) {
    const start = event.iso.replace(/-/g, "");
    const endDate = new Date(`${event.iso}T00:00:00Z`);
    endDate.setUTCDate(endDate.getUTCDate() + 1);
    const end = endDate.toISOString().slice(0, 10).replace(/-/g, "");
    const title = lang === "ar" ? event.ar : event.en;
    const description = lang === "ar" ? event.detailAr : event.detailEn;
    lines.push(
      "BEGIN:VEVENT",
      `UID:hajj-1448-${event.key}@adwatak.cloud`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      "END:VEVENT"
    );
  }
  lines.push("END:VCALENDAR");
  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "hajj-1448.ics";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export default function HajjCountdown({
  lang = "ar",
  withCalendar = true,
}: {
  lang?: HajjLang;
  withCalendar?: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);
  const target = useMemo(() => Date.parse(HAJJ_TARGET_ISO), []);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = now === null ? null : remainingParts(target, now);
  const labels =
    lang === "ar"
      ? ["يوم", "ساعة", "دقيقة", "ثانية"]
      : ["Days", "Hours", "Minutes", "Seconds"];

  return (
    <div className="hajj-countdown-wrap">
      <div className="hajj-countdown" aria-label={lang === "ar" ? "الوقت المتبقي ليوم عرفة" : "Time remaining until Arafah"}>
        {[
          parts?.days ?? 0,
          parts?.hours ?? 0,
          parts?.minutes ?? 0,
          parts?.seconds ?? 0,
        ].map((value, index) => (
          <div key={labels[index]} className="hajj-count-card">
            <span className="hajj-count-num">{now === null ? "—" : String(value).padStart(index === 0 ? 1 : 2, "0")}</span>
            <span className="hajj-count-label">{labels[index]}</span>
          </div>
        ))}
      </div>
      <p className="hajj-count-note">
        {lang === "ar"
          ? "الوقت المتبقي ليوم عرفة 1448 — بتوقيت مكة المكرمة. التواريخ متوقعة وتُؤكد بعد رؤية الهلال."
          : "Time remaining until Arafah 1448 — Makkah time. Dates are expected and confirmed after the moon sighting."}
      </p>
      {withCalendar && (
        <button type="button" className="hajj-calendar-btn" onClick={() => downloadCalendar(lang)}>
          📅 {lang === "ar" ? "أضف مواعيد الحج إلى تقويمك" : "Add Hajj dates to your calendar"}
        </button>
      )}
    </div>
  );
}
