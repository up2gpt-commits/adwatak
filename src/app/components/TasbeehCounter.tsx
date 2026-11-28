"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Breadcrumb from "@/app/components/Breadcrumb";
import RelatedTools from "@/app/components/RelatedTools";
import ShareButtons from "@/app/components/ShareButtons";
import TasbeehAppPromo from "@/app/components/TasbeehAppPromo";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
  speakableSchema,
} from "@/app/components/StructuredData";
import TasbeehContent from "@/app/components/TasbeehContent";
import {
  DHIKR,
  FAQS,
  HOW_TO,
  RELATED,
  SEQUENCE,
  T,
  TARGET_OPTIONS,
  type Dhikr,
  type TasbeehLocale,
} from "@/app/lib/tasbeeh";

type Stats = {
  day: string;
  today: number;
  total: number;
  streak: number;
  lastDay: string;
};

type Settings = {
  sound: boolean;
  haptics: boolean;
};

type Persisted = {
  selectedId: string;
  count: number;
  targets: Record<string, number>;
  custom: Dhikr[];
  stats: Stats;
  settings: Settings;
};

const STORAGE_PREFIX = "tasbeeh-v2";
const RING_RADIUS = 106;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function storageKey(locale: TasbeehLocale): string {
  return `${STORAGE_PREFIX}-${locale}`;
}

function localDay(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDay(day: string, delta: number): string {
  const [year, month, date] = day.split("-").map(Number);
  const value = new Date(year, month - 1, date);
  value.setDate(value.getDate() + delta);
  return localDay(value);
}

function emptyStats(): Stats {
  return { day: "", today: 0, total: 0, streak: 0, lastDay: "" };
}

function recordStats(previous: Stats): Stats {
  const today = localDay();
  const base = previous.day === today ? previous : { ...previous, day: today, today: 0 };
  const yesterday = shiftDay(today, -1);
  const streak =
    base.lastDay === today
      ? base.streak
      : base.lastDay === yesterday
        ? base.streak + 1
        : 1;
  return {
    day: today,
    today: base.today + 1,
    total: base.total + 1,
    streak,
    lastDay: today,
  };
}

function formatNum(value: number): string {
  return value.toLocaleString("en-US");
}

function ProgressRing({ progress }: { progress: number }) {
  const safe = Math.min(1, Math.max(0, progress));
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full -rotate-90" aria-hidden="true">
      <circle
        cx="120"
        cy="120"
        r={RING_RADIUS}
        fill="none"
        stroke="rgba(230,190,99,0.16)"
        strokeWidth="9"
      />
      <circle
        cx="120"
        cy="120"
        r={RING_RADIUS}
        fill="none"
        stroke="#E6BE63"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={RING_CIRCUMFERENCE}
        strokeDashoffset={RING_CIRCUMFERENCE * (1 - safe)}
        style={{ transition: "stroke-dashoffset 160ms ease" }}
      />
    </svg>
  );
}

export default function TasbeehCounter({ locale }: { locale: TasbeehLocale }) {
  const strings = T[locale];
  const isArabic = locale === "ar";

  const [selectedId, setSelectedId] = useState(DHIKR[0].id);
  const [customDhikrs, setCustomDhikrs] = useState<Dhikr[]>([]);
  const [count, setCount] = useState(0);
  const [targets, setTargets] = useState<Record<string, number>>({});
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [settings, setSettings] = useState<Settings>({ sound: false, haptics: true });
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [hydrated, setHydrated] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  const [sequence, setSequence] = useState<{ active: boolean; step: number }>({
    active: false,
    step: 0,
  });
  const [sequenceDone, setSequenceDone] = useState(false);
  const [resetConfirm, setResetConfirm] = useState<null | "current" | "all">(null);
  const [customOpen, setCustomOpen] = useState(false);
  const [customText, setCustomText] = useState("");
  const [customTarget, setCustomTarget] = useState("33");
  const [customError, setCustomError] = useState("");

  const countRef = useRef(0);
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  const audioRef = useRef<AudioContext | null>(null);
  const sequenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapRef = useRef<() => void>(() => {});

  const allDhikrs = useMemo(() => [...DHIKR, ...customDhikrs], [customDhikrs]);
  const current = allDhikrs.find((dhikr) => dhikr.id === selectedId) ?? allDhikrs[0];
  const effectiveTarget = sequence.active
    ? (SEQUENCE[sequence.step]?.target ?? 0)
    : (targets[selectedId] ?? current.target);
  const isOpenCount = effectiveTarget === 0;
  const progress = isOpenCount ? 0 : Math.min(count / effectiveTarget, 1);
  const currentVirtue = current.custom
    ? strings.customVirtue
    : isArabic
      ? current.virtueAr
      : current.virtueEn;

  const latestRef = useRef({ target: effectiveTarget, sequence });
  latestRef.current = { target: effectiveTarget, sequence };

  const playClick = useCallback((accent = false) => {
    if (!settingsRef.current.sound) return;
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioRef.current) audioRef.current = new AudioCtor();
      const context = audioRef.current;
      if (context.state === "suspended") void context.resume();
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "triangle";
      const base = accent ? 880 : 620;
      oscillator.frequency.setValueAtTime(base, now);
      oscillator.frequency.exponentialRampToValueAtTime(base * 0.55, now + 0.07);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(accent ? 0.09 : 0.045, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (accent ? 0.24 : 0.12));
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + (accent ? 0.26 : 0.14));
    } catch {}
  }, []);

  const vibrate = useCallback((pattern: number | number[]) => {
    if (!settingsRef.current.haptics) return;
    try {
      navigator.vibrate?.(pattern);
    } catch {}
  }, []);

  const clearSequenceTimer = useCallback(() => {
    if (sequenceTimerRef.current) {
      clearTimeout(sequenceTimerRef.current);
      sequenceTimerRef.current = null;
    }
  }, []);

  const stopSequence = useCallback(() => {
    clearSequenceTimer();
    setSequence({ active: false, step: 0 });
    setShowComplete(false);
  }, [clearSequenceTimer]);

  const tap = useCallback(() => {
    const { target, sequence: activeSequence } = latestRef.current;
    if (activeSequence.active && target > 0 && countRef.current >= target) return;

    if (sequenceDone) setSequenceDone(false);

    const next = countRef.current + 1;
    countRef.current = next;
    setCount(next);
    setStats((previous) => recordStats(previous));
    vibrate(15);
    playClick(false);

    if (target > 0 && next === target) {
      setShowComplete(true);
      vibrate([60, 40, 60]);
      playClick(true);

      if (activeSequence.active) {
        const step = activeSequence.step;
        clearSequenceTimer();
        sequenceTimerRef.current = setTimeout(() => {
          if (step + 1 >= SEQUENCE.length) {
            setSequence({ active: false, step: 0 });
            setSequenceDone(true);
            setShowComplete(false);
            countRef.current = 0;
            setCount(0);
          } else {
            const nextStep = step + 1;
            setSequence({ active: true, step: nextStep });
            setSelectedId(SEQUENCE[nextStep].id);
            setShowComplete(false);
            countRef.current = 0;
            setCount(0);
          }
        }, 1500);
      }
    }
  }, [clearSequenceTimer, playClick, sequenceDone, vibrate]);

  tapRef.current = tap;

  useEffect(() => {
    let stored: Persisted | null = null;
    try {
      const raw = localStorage.getItem(storageKey(locale));
      if (raw) stored = JSON.parse(raw) as Persisted;
    } catch {}

    let loadedSelected = DHIKR[0].id;
    let loadedCount = 0;
    let loadedTargets: Record<string, number> = {};
    let loadedCustom: Dhikr[] = [];
    let loadedStats = emptyStats();
    let loadedSettings: Settings = { sound: false, haptics: true };

    if (stored) {
      loadedSelected =
        typeof stored.selectedId === "string" &&
        [...DHIKR, ...(Array.isArray(stored.custom) ? stored.custom : [])].some(
          (dhikr) => dhikr.id === stored.selectedId
        )
          ? stored.selectedId
          : DHIKR[0].id;
      loadedCount =
        typeof stored.count === "number" && Number.isFinite(stored.count) && stored.count >= 0
          ? stored.count
          : 0;
      loadedTargets =
        stored.targets && typeof stored.targets === "object" ? stored.targets : {};
      loadedCustom = Array.isArray(stored.custom)
        ? stored.custom.filter(
            (item): item is Dhikr =>
              !!item &&
              typeof item.id === "string" &&
              typeof item.arabic === "string" &&
              typeof item.target === "number"
          )
        : [];
      loadedStats =
        stored.stats && typeof stored.stats === "object"
          ? {
              day: typeof stored.stats.day === "string" ? stored.stats.day : "",
              today:
                typeof stored.stats.today === "number" ? stored.stats.today : 0,
              total:
                typeof stored.stats.total === "number" ? stored.stats.total : 0,
              streak:
                typeof stored.stats.streak === "number" ? stored.stats.streak : 0,
              lastDay:
                typeof stored.stats.lastDay === "string" ? stored.stats.lastDay : "",
            }
          : emptyStats();
      loadedSettings = {
        sound: stored.settings?.sound === true,
        haptics: stored.settings?.haptics !== false,
      };
    } else {
      try {
        const oldTotalKey = locale === "ar" ? "tasbeeh-total" : "tasbeeh-total-en";
        const oldTotal = Number(localStorage.getItem(oldTotalKey) || "0");
        if (Number.isFinite(oldTotal) && oldTotal > 0) {
          loadedStats = { ...loadedStats, total: oldTotal };
        }
      } catch {}
    }

    setSelectedId(loadedSelected);
    setCustomDhikrs(loadedCustom);
    setTargets(loadedTargets);
    setStats(loadedStats);
    setSettings(loadedSettings);
    countRef.current = loadedCount;
    setCount(loadedCount);

    const initialTheme = document.documentElement.getAttribute("data-theme");
    setTheme(initialTheme === "dark" ? "dark" : "light");
    setHydrated(true);
  }, [locale]);

  useEffect(() => {
    if (!hydrated) return;
    const payload: Persisted = {
      selectedId,
      count,
      targets,
      custom: customDhikrs,
      stats,
      settings,
    };
    try {
      localStorage.setItem(storageKey(locale), JSON.stringify(payload));
    } catch {}
  }, [hydrated, locale, selectedId, count, targets, customDhikrs, stats, settings]);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () =>
      setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!focusMode) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [focusMode]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFocusMode(false);
        setResetConfirm(null);
        setCustomOpen(false);
        return;
      }
      if (event.code !== "Space" && event.key !== " ") return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        target.closest("input, textarea, select, button, a, [contenteditable='true']")
      ) {
        return;
      }
      event.preventDefault();
      tapRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return () => {
      clearSequenceTimer();
      try {
        void audioRef.current?.close();
      } catch {}
    };
  }, [clearSequenceTimer]);

  const selectDhikr = useCallback(
    (id: string) => {
      stopSequence();
      setSelectedId(id);
      countRef.current = 0;
      setCount(0);
      setShowComplete(false);
      setSequenceDone(false);
    },
    [stopSequence]
  );

  const changeTarget = useCallback(
    (value: number) => {
      stopSequence();
      setTargets((previous) => ({ ...previous, [selectedId]: value }));
      setShowComplete(false);
      setSequenceDone(false);
    },
    [selectedId, stopSequence]
  );

  const performReset = useCallback(
    (mode: "current" | "all") => {
      stopSequence();
      countRef.current = 0;
      setCount(0);
      setShowComplete(false);
      setSequenceDone(false);
      if (mode === "all") {
        setStats({ day: localDay(), today: 0, total: 0, streak: 0, lastDay: "" });
      }
      setResetConfirm(null);
    },
    [stopSequence]
  );

  const startSequence = useCallback(() => {
    if (sequence.active) {
      stopSequence();
      return;
    }
    clearSequenceTimer();
    setSequence({ active: true, step: 0 });
    setSelectedId(SEQUENCE[0].id);
    setShowComplete(false);
    setSequenceDone(false);
    countRef.current = 0;
    setCount(0);
  }, [clearSequenceTimer, sequence.active, stopSequence]);

  const nextDhikr = useCallback(() => {
    const index = allDhikrs.findIndex((dhikr) => dhikr.id === selectedId);
    const next = allDhikrs[(index + 1) % allDhikrs.length];
    selectDhikr(next.id);
  }, [allDhikrs, selectedId, selectDhikr]);

  const addCustomDhikr = useCallback(() => {
    const text = customText.trim();
    if (!text) {
      setCustomError(strings.customEmpty);
      return;
    }
    const parsedTarget = Math.max(
      1,
      Math.min(100000, Number.parseInt(customTarget, 10) || 33)
    );
    const id = `custom-${Date.now()}`;
    const item: Dhikr = {
      id,
      arabic: text.slice(0, 300),
      transliteration: "",
      meaning: "",
      labelAr: text.slice(0, 28),
      labelEn: text.slice(0, 28),
      target: parsedTarget,
      virtueAr: T.ar.customVirtue,
      virtueEn: T.en.customVirtue,
      custom: true,
    };
    setCustomDhikrs((previous) => [...previous, item]);
    setCustomText("");
    setCustomTarget("33");
    setCustomError("");
    setCustomOpen(false);
    stopSequence();
    setSelectedId(id);
    countRef.current = 0;
    setCount(0);
    setShowComplete(false);
    setSequenceDone(false);
  }, [customTarget, customText, stopSequence, strings.customEmpty]);

  const deleteCustomDhikr = useCallback(() => {
    if (!current.custom) return;
    if (!window.confirm(strings.customDelete + "?")) return;
    setCustomDhikrs((previous) => previous.filter((dhikr) => dhikr.id !== current.id));
    setSelectedId(DHIKR[0].id);
    countRef.current = 0;
    setCount(0);
    stopSequence();
  }, [current.custom, current.id, stopSequence, strings.customDelete]);

  const toggleSound = useCallback(() => {
    setSettings((previous) => ({ ...previous, sound: !previous.sound }));
  }, []);

  const toggleHaptics = useCallback(() => {
    setSettings((previous) => ({ ...previous, haptics: !previous.haptics }));
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  }, [theme]);

  const today = localDay();
  const yesterday = shiftDay(today, -1);
  const displayToday = stats.day === today ? stats.today : 0;
  const displayStreak =
    stats.lastDay === today || stats.lastDay === yesterday ? stats.streak : 0;
  const countLabel = formatNum(count);
  const targetLabel = isOpenCount ? "∞" : formatNum(effectiveTarget);
  const countSize =
    countLabel.length > 5 ? "text-4xl" : countLabel.length > 3 ? "text-5xl" : "text-6xl";

  const faqs = useMemo(
    () =>
      FAQS.map((faq) => ({
        question: isArabic ? faq.qAr : faq.qEn,
        answer: isArabic ? faq.aAr : faq.aEn,
      })),
    [isArabic]
  );

  const webApplication = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: isArabic
      ? "المسبحة الإلكترونية أونلاين — أدواتك"
      : "Tasbeeh Counter Online — Adwatak",
    url: isArabic
      ? "https://adwatak.cloud/tools/tasbeeh-counter"
      : "https://adwatak.cloud/en/tools/tasbeeh-counter",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    inLanguage: locale,
    description: isArabic
      ? "مسبحة إلكترونية أونلاين مجانية بدون تحميل لحساب التسبيح والاستغفار والأذكار اليومية مع حفظ تلقائي للعدد وإمكانية تخصيص الذكر والهدف."
      : "A free online tasbeeh counter for dhikr, istighfar, and daily adhkar, with automatic saving and custom adhkar and targets.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isAccessibleForFree: true,
  };

  const breadcrumbItems = isArabic
    ? [
        { name: "الرئيسية", url: "https://adwatak.cloud" },
        {
          name: "الأدوات الإسلامية",
          url: "https://adwatak.cloud/category/islamic",
        },
        {
          name: "المسبحة الإلكترونية",
          url: "https://adwatak.cloud/tools/tasbeeh-counter",
        },
      ]
    : [
        { name: "Home", url: "https://adwatak.cloud/en" },
        {
          name: "Islamic Tools",
          url: "https://adwatak.cloud/en/category/islamic",
        },
        {
          name: "Tasbeeh Counter",
          url: "https://adwatak.cloud/en/tools/tasbeeh-counter",
        },
      ];

  const howTo = HOW_TO[locale];
  const howToSteps = howTo.steps.map((step, index) => ({
    name: isArabic ? `الخطوة ${index + 1}` : `Step ${index + 1}`,
    text: step,
  }));

  return (
    <div className="mx-auto max-w-[860px]" dir={isArabic ? "rtl" : "ltr"}>
      <StructuredData data={webApplication} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      <StructuredData
        data={howToSchema(howTo.name, howTo.description, howToSteps, "PT2M", locale)}
      />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

      <Breadcrumb
        lang={locale}
        category={isArabic ? "الأدوات الإسلامية" : "Islamic Tools"}
        categorySlug="islamic"
        toolName={isArabic ? "المسبحة الإلكترونية" : "Tasbeeh Counter"}
      />

      <header className="mb-5 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E6BE63]/40 bg-[var(--gold-soft)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[var(--gold-ink)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]" aria-hidden="true" />
          {strings.badge}
        </span>
        <h1 className="mx-auto mt-3 max-w-3xl text-2xl font-black leading-[1.6] text-[var(--text-main)] sm:text-4xl sm:leading-[1.5]">
          {strings.h1}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[var(--text-muted)] sm:text-base">
          {strings.intro}
        </p>
      </header>

      <section className="rounded-[30px] border border-[var(--border)] bg-[var(--card-bg)] p-4 shadow-[var(--shadow-lg)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={settings.sound}
              aria-label={settings.sound ? strings.soundOn : strings.soundOff}
              title={settings.sound ? strings.soundOn : strings.soundOff}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] text-lg transition-colors hover:border-[#E6BE63]/60"
            >
              {settings.sound ? "🔊" : "🔇"}
            </button>
            <button
              type="button"
              onClick={toggleHaptics}
              aria-pressed={settings.haptics}
              aria-label={settings.haptics ? strings.hapticsOn : strings.hapticsOff}
              title={settings.haptics ? strings.hapticsOn : strings.hapticsOff}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] text-lg transition-colors hover:border-[#E6BE63]/60 ${
                settings.haptics ? "" : "opacity-50"
              }`}
            >
              📳
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? strings.lightMode : strings.darkMode}
              title={theme === "dark" ? strings.lightMode : strings.darkMode}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] text-lg transition-colors hover:border-[#E6BE63]/60"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <button
              type="button"
              onClick={() => setFocusMode(true)}
              aria-label={strings.focus}
              title={strings.focus}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] text-lg transition-colors hover:border-[#E6BE63]/60"
            >
              ⛶
            </button>
          </div>

          <button
            type="button"
            onClick={startSequence}
            className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-black transition-colors ${
              sequence.active
                ? "border-[var(--emerald-dark)] bg-[var(--emerald-dark)] text-white"
                : "border-[#E6BE63]/50 bg-[var(--gold-soft)] text-[var(--gold-ink)] hover:border-[#E6BE63]"
            }`}
          >
            {sequence.active ? strings.sequenceStop : strings.sequenceStart}
          </button>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-bold text-[var(--text-muted)]">
            {strings.selectDhikr}
          </p>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {allDhikrs.map((dhikr) => {
              const active = dhikr.id === selectedId;
              return (
                <button
                  key={dhikr.id}
                  type="button"
                  onClick={() => selectDhikr(dhikr.id)}
                  className={`shrink-0 rounded-full border px-3 py-2 text-xs font-bold transition-colors ${
                    active
                      ? "border-[var(--emerald-dark)] bg-[var(--emerald-dark)] text-white"
                      : "border-[var(--border)] bg-[var(--bg-sub)] text-[var(--text-main)] hover:border-[#E6BE63]"
                  }`}
                >
                  <span className="block max-w-[180px] truncate">
                    {isArabic ? dhikr.labelAr : dhikr.labelEn}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setCustomError("");
                setCustomOpen(true);
              }}
              className="shrink-0 rounded-full border border-dashed border-[var(--gold)] bg-transparent px-3 py-2 text-xs font-bold text-[var(--gold-ink)] transition-colors hover:bg-[var(--gold-soft)]"
            >
              {strings.addCustom}
            </button>
          </div>
        </div>

        <div className="mt-5 text-center">
          <p
            className="mx-auto max-w-2xl text-xl leading-[2.1] text-[var(--text-main)] sm:text-2xl"
            style={{
              fontFamily: isArabic
                ? "var(--font-amiri), 'Traditional Arabic', serif"
                : "Georgia, 'Times New Roman', serif",
            }}
          >
            {current.arabic}
          </p>
          {!isArabic && current.transliteration && (
            <p className="mt-1 text-sm font-semibold text-[var(--text-muted)]">
              {current.transliteration}
            </p>
          )}
          {!isArabic && current.meaning && (
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">{current.meaning}</p>
          )}
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-7 text-[var(--text-muted)]">
            <span className="font-black text-[var(--gold-ink)]">{strings.virtueLabel}:</span>{" "}
            {currentVirtue}
          </p>
          {current.custom && (
            <button
              type="button"
              onClick={deleteCustomDhikr}
              className="mt-2 rounded-lg px-2 py-1 text-[11px] font-bold text-red-600 underline decoration-red-300 underline-offset-4 hover:text-red-700"
            >
              {strings.customDelete}
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold text-[var(--text-muted)]">{strings.target}:</span>
          {TARGET_OPTIONS.map((option) => {
            const active = effectiveTarget === option;
            return (
              <button
                key={option}
                type="button"
                disabled={sequence.active}
                onClick={() => changeTarget(option)}
                className={`min-h-[36px] rounded-full border px-3 py-1.5 text-xs font-black transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  active
                    ? "border-[#C89B3C] bg-[var(--gold-soft)] text-[var(--gold-ink)]"
                    : "border-[var(--border)] bg-[var(--bg-sub)] text-[var(--text-main)] hover:border-[#E6BE63]"
                }`}
              >
                {option === 0 ? strings.open : formatNum(option)}
              </button>
            );
          })}
        </div>

        {sequence.active && (
          <div className="mt-4 rounded-2xl border border-[#E6BE63]/40 bg-[var(--gold-soft)] p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-black text-[var(--gold-ink)]">
                {strings.sequenceTitle} — {strings.sequenceStep} {sequence.step + 1}/
                {SEQUENCE.length}
              </p>
              <button
                type="button"
                onClick={stopSequence}
                className="text-[11px] font-bold text-[var(--gold-ink)] underline underline-offset-4"
              >
                {strings.sequenceStop}
              </button>
            </div>
            <div className="mt-2 flex gap-1">
              {SEQUENCE.map((step, index) => {
                const stepDhikr = allDhikrs.find((dhikr) => dhikr.id === step.id);
                return (
                  <span
                    key={step.id}
                    className={`h-1.5 flex-1 rounded-full ${
                      index <= sequence.step ? "bg-[#C89B3C]" : "bg-[#C89B3C]/20"
                    }`}
                    title={stepDhikr ? (isArabic ? stepDhikr.labelAr : stepDhikr.labelEn) : ""}
                  />
                );
              })}
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[var(--gold-ink)]">
              {SEQUENCE.map((step, index) => {
                const stepDhikr = allDhikrs.find((dhikr) => dhikr.id === step.id);
                return `${stepDhikr ? (isArabic ? stepDhikr.labelAr : stepDhikr.labelEn) : step.id} ${step.target}${index < SEQUENCE.length - 1 ? " → " : ""}`;
              }).join("")}
            </p>
          </div>
        )}

        <div className="mt-5 flex justify-center">
          <div className="relative h-[224px] w-[224px] sm:h-[252px] sm:w-[252px]">
            <div className="absolute inset-0">
              <ProgressRing progress={progress} />
            </div>
            <button
              type="button"
              onClick={tap}
              aria-label={`${strings.counterAria}: ${isArabic ? current.labelAr : current.labelEn} — ${countLabel} / ${targetLabel}`}
              className="absolute left-1/2 top-1/2 flex h-[188px] w-[188px] -translate-x-1/2 -translate-y-1/2 touch-manipulation select-none flex-col items-center justify-center rounded-full border border-[#E6BE63]/35 text-center shadow-[0_18px_50px_rgba(8,59,46,0.32)] transition-transform active:scale-[0.97] sm:h-[214px] sm:w-[214px]"
              style={{
                background:
                  "radial-gradient(circle at 50% 28%, var(--emerald) 0%, var(--emerald-deep) 74%)",
              }}
            >
              <span
                className={`font-black tabular-nums text-[#F2DCA8] ${countSize}`}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {countLabel}
              </span>
              <span className="mt-0.5 text-sm font-bold text-[#E6BE63]">
                {isOpenCount ? "∞" : `/ ${targetLabel}`}
              </span>
              <span className="mt-2 max-w-[150px] text-[10px] font-bold uppercase tracking-[0.12em] text-[#F2DCA8]">
                {strings.tapHint}
              </span>
            </button>
          </div>
        </div>

        {showComplete && (
          <div
            className="mt-4 rounded-2xl border border-[#E6BE63]/50 bg-[var(--gold-soft)] p-4 text-center"
            role="status"
            aria-live="polite"
          >
            <p className="text-sm font-black text-[var(--gold-ink)]">
              ✅ {strings.completionTitle} {strings.completionText}
            </p>
            {sequence.active ? (
              <p className="mt-1 text-xs text-[var(--gold-ink)]">
                {strings.sequenceNext}
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => performReset("current")}
                  className="min-h-[40px] rounded-lg bg-[var(--emerald-dark)] px-3 py-2 text-xs font-black text-white transition-colors hover:opacity-90"
                >
                  {strings.newCycle}
                </button>
                <button
                  type="button"
                  onClick={nextDhikr}
                  className="min-h-[40px] rounded-lg border border-[#C89B3C]/40 bg-[var(--bg-sub)] px-3 py-2 text-xs font-black text-[var(--gold-ink)] transition-colors hover:bg-[var(--card-bg)]"
                >
                  {strings.nextDhikr}
                </button>
              </div>
            )}
          </div>
        )}

        {sequenceDone && (
          <div
            className="mt-4 rounded-2xl border border-emerald-300/50 bg-[var(--emerald-soft)] p-4 text-center"
            role="status"
            aria-live="polite"
          >
            <p className="text-sm font-black text-[var(--emerald-ink)]">
              ✅ {strings.sequenceDoneTitle}
            </p>
            <p className="mt-1 text-xs leading-6 text-[var(--text-muted)]">
              {strings.sequenceDoneText}
            </p>
            <button
              type="button"
              onClick={() => setSequenceDone(false)}
              className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-xs font-bold text-[var(--text-main)]"
            >
              {strings.cancel}
            </button>
          </div>
        )}

        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-sub)] p-3 text-center">
            <p className="text-lg font-black tabular-nums text-[var(--emerald-ink)]">
              {formatNum(displayToday)}
            </p>
            <p className="mt-0.5 text-[10px] font-bold text-[var(--text-muted-strong)]">
              {strings.statsToday}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-sub)] p-3 text-center">
            <p className="text-lg font-black tabular-nums text-[var(--emerald-ink)]">
              {formatNum(stats.total)}
            </p>
            <p className="mt-0.5 text-[10px] font-bold text-[var(--text-muted-strong)]">
              {strings.statsTotal}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-sub)] p-3 text-center">
            <p className="text-lg font-black tabular-nums text-[var(--emerald-ink)]">
              {formatNum(displayStreak)}
            </p>
            <p className="mt-0.5 text-[10px] font-bold text-[var(--text-muted-strong)]">
              {strings.statsStreak}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setResetConfirm("current")}
            className="text-xs font-bold text-[var(--text-muted)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--text-main)]"
          >
            {strings.resetCurrent}
          </button>
          <span className="text-[var(--text-muted-strong)]" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setResetConfirm("all")}
            className="text-xs font-bold text-red-600 underline decoration-red-200 underline-offset-4 transition-colors hover:text-red-700"
          >
            {strings.resetAll}
          </button>
        </div>
      </section>

      <TasbeehContent locale={locale} />

      <section className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow-[var(--shadow-md)] sm:p-7">
        <h2 className="text-xl font-black leading-8 text-[var(--text-main)] sm:text-2xl">
          {strings.faqTitle}
        </h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">{strings.faqSubtitle}</p>
        <div className="mt-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group border-b border-[var(--border)] py-1 last:border-b-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-1 py-3 text-start text-sm font-bold text-[var(--text-main)] transition-colors hover:text-[var(--emerald)] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span
                  className="shrink-0 text-lg text-[var(--gold-ink)] transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-1 pb-4 text-sm leading-8 text-[var(--text-muted)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <RelatedTools tools={RELATED[locale]} lang={locale} />
      <ShareButtons lang={locale} />

      {focusMode && (
        <div
          className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-[var(--bg-main)]"
          role="dialog"
          aria-modal="true"
          aria-label={strings.focus}
        >
          <button
            type="button"
            onClick={tap}
            className="absolute inset-0 h-full w-full cursor-pointer bg-transparent"
            aria-label={`${strings.counterAria}: ${isArabic ? current.labelAr : current.labelEn} — ${countLabel} / ${targetLabel}`}
          />
          <div className="pointer-events-none relative flex flex-1 flex-col items-center justify-center px-5 text-center">
            <p
              className="mx-auto max-w-2xl text-xl leading-[2.1] text-[var(--text-main)] sm:text-3xl"
              style={{
                fontFamily: isArabic
                  ? "var(--font-amiri), 'Traditional Arabic', serif"
                  : "Georgia, 'Times New Roman', serif",
              }}
            >
              {current.arabic}
            </p>
            <div className="relative mt-7 h-[260px] w-[260px] sm:h-[310px] sm:w-[310px]">
              <div className="absolute inset-0">
                <ProgressRing progress={progress} />
              </div>
              <div className="absolute inset-[26px] flex flex-col items-center justify-center rounded-full border border-[#E6BE63]/30 text-center shadow-[0_18px_60px_rgba(8,59,46,0.32)]"
                style={{
                  background:
                    "radial-gradient(circle at 50% 28%, var(--emerald) 0%, var(--emerald-deep) 74%)",
                }}
              >
                <span className="text-6xl font-black tabular-nums text-[#F2DCA8] sm:text-7xl">
                  {countLabel}
                </span>
                <span className="mt-1 text-sm font-bold text-[#E6BE63]">
                  {isOpenCount ? "∞" : `/ ${targetLabel}`}
                </span>
              </div>
            </div>
            <p className="mt-5 text-xs font-bold text-[var(--text-muted)]">
              {strings.focusHint}
            </p>
            {showComplete && (
              <p className="mt-2 text-sm font-black text-[var(--gold-ink)]" role="status" aria-live="polite">
                ✅ {strings.completionTitle}
              </p>
            )}
          </div>
          <div className="absolute left-4 right-4 top-4 z-10 flex justify-between">
            <button
              type="button"
              onClick={() => setFocusMode(false)}
              aria-label={strings.focusExit}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card-bg)] text-lg shadow-[var(--shadow-md)]"
            >
              ✕
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={settings.sound ? strings.soundOn : strings.soundOff}
              aria-pressed={settings.sound}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--card-bg)] text-lg shadow-[var(--shadow-md)]"
            >
              {settings.sound ? "🔊" : "🔇"}
            </button>
          </div>
        </div>
      )}

      {resetConfirm && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tasbeeh-reset-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setResetConfirm(null);
          }}
        >
          <div className="w-full max-w-sm rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 text-center shadow-[var(--shadow-lg)]">
            <h2
              id="tasbeeh-reset-title"
              className="text-lg font-black text-[var(--text-main)]"
            >
              {strings.resetTitle}
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
              {resetConfirm === "all" ? strings.resetAllText : strings.resetCurrentText}
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => performReset(resetConfirm)}
                className="min-h-[44px] flex-1 rounded-xl bg-red-600 px-4 py-2 text-sm font-black text-white transition-colors hover:bg-red-700"
              >
                {strings.resetConfirm}
              </button>
              <button
                type="button"
                onClick={() => setResetConfirm(null)}
                className="min-h-[44px] flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] px-4 py-2 text-sm font-bold text-[var(--text-main)]"
              >
                {strings.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {customOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tasbeeh-custom-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setCustomOpen(false);
          }}
        >
          <div className="w-full max-w-sm rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-[var(--shadow-lg)]">
            <h2
              id="tasbeeh-custom-title"
              className="text-lg font-black text-[var(--text-main)]"
            >
              {strings.customTitle}
            </h2>
            <label
              htmlFor="tasbeeh-custom-text"
              className="mt-4 block text-xs font-bold text-[var(--text-muted)]"
            >
              {strings.customLabel}
            </label>
            <textarea
              id="tasbeeh-custom-text"
              value={customText}
              onChange={(event) => setCustomText(event.target.value)}
              rows={3}
              maxLength={300}
              placeholder={strings.customPlaceholder}
              className="mt-1.5 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] px-3 py-2 text-sm text-[var(--text-main)] outline-none focus:border-[var(--gold)]"
              autoFocus
            />
            <label
              htmlFor="tasbeeh-custom-target"
              className="mt-3 block text-xs font-bold text-[var(--text-muted)]"
            >
              {strings.customTarget}
            </label>
            <input
              id="tasbeeh-custom-target"
              type="number"
              min={1}
              max={100000}
              inputMode="numeric"
              value={customTarget}
              onChange={(event) => setCustomTarget(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] px-3 py-2 text-sm text-[var(--text-main)] outline-none focus:border-[var(--gold)]"
            />
            {customError && (
              <p className="mt-2 text-xs font-bold text-red-600" role="alert">
                {customError}
              </p>
            )}
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={addCustomDhikr}
                disabled={!customText.trim()}
                className="min-h-[44px] flex-1 rounded-xl bg-[var(--emerald-dark)] px-4 py-2 text-sm font-black text-white transition-opacity disabled:opacity-50"
              >
                {strings.customSave}
              </button>
              <button
                type="button"
                onClick={() => setCustomOpen(false)}
                className="min-h-[44px] flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg-sub)] px-4 py-2 text-sm font-bold text-[var(--text-main)]"
              >
                {strings.customCancel}
              </button>
            </div>
          </div>
        </div>
      )}

      <TasbeehAppPromo
        locale={locale}
        blocked={
          focusMode ||
          customOpen ||
          resetConfirm !== null ||
          sequence.active ||
          showComplete
        }
      />
    </div>
  );
}
