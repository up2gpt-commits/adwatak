"use client";

import { useEffect, useState } from "react";

type Timing = { key: string; label: string; time: string };

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}

function secondsInZone(timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })
    .formatToParts(new Date())
    .reduce<Record<string, string>>((acc, part) => {
      if (part.type !== "literal") acc[part.type] = part.value;
      return acc;
    }, {});
  return (
    Number(parts.hour) * 3600 +
    Number(parts.minute) * 60 +
    Number(parts.second)
  );
}

export default function PrayerCountdown({
  timings,
  timeZone,
}: {
  timings: Timing[];
  timeZone: string;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(secondsInZone(timeZone));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  if (now === null) {
    return (
      <div className="rounded-2xl border border-[#C89B3C]/25 bg-[#FBF7EE] px-4 py-3 text-sm font-bold text-[#5E4A2A]">
        جارٍ حساب الصلاة القادمة…
      </div>
    );
  }

  const prayers = timings.filter((item) => item.key !== "Sunrise");
  const currentMinutes = now / 60;
  let next = prayers.find((item) => toMinutes(item.time) > currentMinutes);
  let dayOffset = 0;
  if (!next) {
    next = prayers[0];
    dayOffset = 1440;
  }
  const diffSeconds =
    (toMinutes(next.time) + dayOffset) * 60 - now;
  const hours = Math.floor(diffSeconds / 3600);
  const minutes = Math.floor((diffSeconds % 3600) / 60);
  const seconds = diffSeconds % 60;
  const clock = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}:${String(seconds).padStart(2, "0")}`;

  return (
    <div className="rounded-2xl border border-[#C89B3C]/25 bg-[#FBF7EE] px-4 py-3">
      <p className="text-[11px] font-bold text-[#8A5A12]">
        الصلاة القادمة
      </p>
      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xl font-black text-[#083B2E]">{next.label}</p>
        <p className="text-sm font-black tabular-nums text-[#0C5A46]">
          بعد {clock}
        </p>
      </div>
      <p className="mt-1 text-[11px] text-[#5E6B66]">
        وقت الأذان {next.time} بتوقيت المدينة
      </p>
    </div>
  );
}
