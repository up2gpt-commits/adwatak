"use client";

import { useRef, useState } from "react";
import {
  DEFAULT_ANSWERS,
  PRESETS,
  QUESTIONS,
  scoreBanks,
  type Answers,
  type BankLocale,
  type Preset,
  type RankedBank,
} from "@/app/lib/best-bank-egypt";

const PAGE_URL: Record<BankLocale, string> = {
  ar: "https://adwatak.cloud/tools/best-bank-egypt",
  en: "https://adwatak.cloud/en/tools/best-bank-egypt",
};

const COPY = {
  ar: {
    presetsLabel: "اختيارات سريعة",
    quizTitle: "أجب على 5 أسئلة سريعة",
    quizHint: "اختر الأقرب لاحتياجك، أو استخدم اختصاراً سريعاً من الأعلى.",
    submit: "رشّح لي أنسب 3 بنوك",
    reset: "إعادة الاختيار",
    resultsTitle: "أفضل 3 بنوك مرشحة لك",
    resultsHint: "الترشيح مبني على إجاباتك، وليس نصيحة مالية أو عرضاً بنكياً ملزماً.",
    rank: ["الترشيح الأول", "الترشيح الثاني", "الترشيح الثالث"],
    match: "توافق",
    note: "ملاحظة:",
    compareTitle: "مقارنة سريعة بين البنوك الثلاثة",
    thBank: "البنك / الحساب",
    thMin: "الحد الأدنى",
    thFees: "المصاريف الإدارية",
    thYield: "العائد / الفائدة",
    thUsd: "الدولار / الفريلانس",
    thId: "فتح بالبطاقة فقط",
    share: "مشاركة النتيجة على واتساب",
    copy: "نسخ ملخص الترشيح",
    copied: "تم نسخ الملخص ✓",
    scoreNote:
      "درجة التوافق تقديرية لمقارنة الخيارات، وليست ضماناً للقبول أو لسعر العائد. راجع شروط البنك قبل الفتح.",
  },
  en: {
    presetsLabel: "Quick picks",
    quizTitle: "Answer 5 quick questions",
    quizHint: "Pick what fits you best, or use a quick preset above.",
    submit: "Show my top 3 banks",
    reset: "Start over",
    resultsTitle: "Your top 3 bank matches",
    resultsHint:
      "Matches are based on your answers, not financial advice or a binding bank offer.",
    rank: ["Top match", "Second match", "Third match"],
    match: "match",
    note: "Note:",
    compareTitle: "Quick comparison of your top 3",
    thBank: "Bank / account",
    thMin: "Minimum opening",
    thFees: "Admin fees",
    thYield: "Yield / interest",
    thUsd: "USD / freelance",
    thId: "ID-only opening",
    share: "Share result on WhatsApp",
    copy: "Copy recommendation",
    copied: "Summary copied ✓",
    scoreNote:
      "The match score is an indicative comparison, not a guarantee of approval or yield. Always check the bank's current terms before opening.",
  },
} as const;

function text(
  value: { ar: string; en: string },
  lang: BankLocale,
): string {
  return value[lang];
}

export default function BestBankEgyptClient({ lang }: { lang: BankLocale }) {
  const t = COPY[lang];
  const isArabic = lang === "ar";
  const [answers, setAnswers] = useState<Answers>(DEFAULT_ANSWERS);
  const [results, setResults] = useState<RankedBank[] | null>(null);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const choose = (key: keyof Answers, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setActivePreset(null);
  };

  const calculate = (nextAnswers: Answers = answers) => {
    setResults(scoreBanks(nextAnswers));
    setCopied(false);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const applyPreset = (preset: Preset) => {
    setAnswers(preset.answers);
    setActivePreset(preset.key);
    calculate(preset.answers);
  };

  const reset = () => {
    setAnswers(DEFAULT_ANSWERS);
    setResults(null);
    setActivePreset(null);
    setCopied(false);
  };

  const buildSummary = () => {
    if (!results) return "";
    const lines = results.map(
      (bank, index) =>
        `${index + 1}. ${text(bank.name, lang)} — ${text(bank.account, lang)} (${bank.matchPct}% ${t.match})`,
    );
    return [
      isArabic
        ? "نتيجتي من أداة «أي بنك يناسبك في مصر؟» على أدواتك:"
        : "My result from Adwatak's “Which bank is right for me in Egypt?” tool:",
      ...lines,
      isArabic ? `جرّب الأداة: ${PAGE_URL[lang]}` : `Try the tool: ${PAGE_URL[lang]}`,
    ].join("\n");
  };

  const share = () => {
    const summary = buildSummary();
    if (!summary) return;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(summary)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const copy = async () => {
    const summary = buildSummary();
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="text-left rtl:text-right">
      <div className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
        <span className="w-full text-center text-[11px] font-black uppercase tracking-[0.12em] text-[#8A5A12]">
          {t.presetsLabel}
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.key}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`rounded-full border px-3.5 py-2.5 text-xs font-bold transition ${
              activePreset === preset.key
                ? "border-[#0C5A46] bg-[#0C5A46] text-white"
                : "border-[#E3D8C0] bg-white text-[#5E6B66] hover:border-[#C89B3C] hover:text-[#083B2E]"
            }`}
          >
            {text(preset.label, lang)}
          </button>
        ))}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          calculate();
        }}
        className="mx-auto mt-5 max-w-3xl rounded-3xl border border-[#E3D8C0] bg-white p-4 shadow-[0_18px_50px_-38px_rgba(8,59,46,0.45)] sm:p-6"
      >
        <div className="mb-5">
          <h2 className="text-xl font-black text-[#083B2E]">{t.quizTitle}</h2>
          <p className="mt-1 text-xs leading-6 text-[#5E6B66]">{t.quizHint}</p>
        </div>

        <div className="space-y-5">
          {QUESTIONS.map((question, questionIndex) => (
            <fieldset key={question.key}>
              <legend className="mb-2 text-sm font-black text-[#083B2E]">
                {questionIndex + 1}. {text(question.label, lang)}
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {question.options.map((option) => {
                  const selected = answers[question.key] === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-sm font-semibold transition ${
                        selected
                          ? "border-[#0C5A46] bg-[#0C5A46]/[0.06] text-[#083B2E]"
                          : "border-[#E3D8C0] bg-white text-[#5E6B66] hover:border-[#C89B3C]"
                      }`}
                    >
                      <input
                        type="radio"
                        name={question.key}
                        value={option.value}
                        checked={selected}
                        onChange={() => choose(question.key, option.value)}
                        className="h-4 w-4 shrink-0 accent-[#0C5A46]"
                      />
                      <span>{text(option.label, lang)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="submit"
            className="min-h-[48px] flex-1 rounded-full bg-[#C89B3C] px-5 text-sm font-black text-[#241A0B] transition hover:bg-[#D8AD4F]"
          >
            {t.submit}
          </button>
          <button
            type="button"
            onClick={reset}
            className="min-h-[48px] rounded-full border border-[#D9D0BE] bg-white px-5 text-sm font-bold text-[#5E6B66] transition hover:border-[#C89B3C]"
          >
            {t.reset}
          </button>
        </div>
      </form>

      {results ? (
        <section
          ref={resultsRef}
          aria-live="polite"
          className="mx-auto mt-8 max-w-3xl scroll-mt-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-black text-[#8A5A12]">
                {isArabic ? "نتيجتك الآن" : "YOUR RESULT"}
              </p>
              <h2 className="mt-1 text-xl font-black text-[#083B2E]">
                {t.resultsTitle}
              </h2>
              <p className="mt-1 text-xs leading-6 text-[#5E6B66]">
                {t.resultsHint}
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="min-h-[40px] rounded-full border border-[#D9D0BE] bg-white px-3 py-2 text-xs font-bold text-[#5E6B66] transition hover:border-[#C89B3C]"
            >
              {t.reset}
            </button>
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {results.map((bank, index) => (
              <article
                key={bank.id}
                className={`flex flex-col rounded-2xl border bg-white p-4 ${
                  index === 0
                    ? "border-[#C89B3C] shadow-[0_18px_40px_-30px_rgba(200,155,60,0.8)]"
                    : "border-[#E3D8C0]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0C5A46]/10 px-2.5 py-1 text-[10px] font-black text-[#0C5A46]">
                    {t.rank[index]}
                  </span>
                  <span className="rounded-full bg-[#C89B3C]/15 px-2.5 py-1 text-[10px] font-black text-[#8A5A12]">
                    {bank.matchPct}% {t.match}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-black text-[#083B2E]">
                  {text(bank.name, lang)}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-[#0C5A46]">
                  {text(bank.account, lang)}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 ps-5 text-xs leading-6 text-[#3A3129]">
                  {bank.pros[lang].map((pro) => (
                    <li key={pro}>{pro}</li>
                  ))}
                </ul>
                <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[11px] leading-5 text-rose-800">
                  <strong>{t.note}</strong> {text(bank.caution, lang)}
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-6 text-lg font-black text-[#083B2E]">
            {t.compareTitle}
          </h3>

          <div className="mt-3 space-y-2 sm:hidden">
            {results.map((bank) => (
              <div
                key={bank.id}
                className="rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-3"
              >
                <p className="text-sm font-black text-[#083B2E]">
                  {text(bank.name, lang)}
                </p>
                <p className="text-[11px] font-bold text-[#0C5A46]">
                  {text(bank.account, lang)}
                </p>
                <dl className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                  {[
                    [t.thMin, bank.minBalance],
                    [t.thFees, bank.fees],
                    [t.thYield, bank.yieldInfo],
                    [t.thUsd, bank.usdSupport],
                    [t.thId, bank.idOnly],
                  ].map(([label, value]) => (
                    <div
                      key={String(label)}
                      className="rounded-lg bg-white p-2"
                    >
                      <dt className="text-[10px] text-[#6B5B45]">
                        {String(label)}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#083B2E]">
                        {text(
                          value as { ar: string; en: string },
                          lang,
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-2xl border border-[#E3D8C0] bg-white sm:block">
            <table className="w-full min-w-[720px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#EDE4D3] bg-[#FBF7EE] text-left text-[11px] text-[#6B5B45] rtl:text-right">
                  <th className="px-3 py-2.5 font-bold">{t.thBank}</th>
                  <th className="px-3 py-2.5 font-bold">{t.thMin}</th>
                  <th className="px-3 py-2.5 font-bold">{t.thFees}</th>
                  <th className="px-3 py-2.5 font-bold">{t.thYield}</th>
                  <th className="px-3 py-2.5 font-bold">{t.thUsd}</th>
                  <th className="px-3 py-2.5 font-bold">{t.thId}</th>
                </tr>
              </thead>
              <tbody>
                {results.map((bank) => (
                  <tr
                    key={bank.id}
                    className="border-b border-[#F3EDE1] last:border-0"
                  >
                    <td className="px-3 py-2.5">
                      <span className="block font-black text-[#083B2E]">
                        {text(bank.name, lang)}
                      </span>
                      <span className="block text-[10px] text-[#5E6B66]">
                        {text(bank.account, lang)}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-[#3A3129]">
                      {text(bank.minBalance, lang)}
                    </td>
                    <td className="px-3 py-2.5 text-[#3A3129]">
                      {text(bank.fees, lang)}
                    </td>
                    <td className="px-3 py-2.5 text-[#3A3129]">
                      {text(bank.yieldInfo, lang)}
                    </td>
                    <td className="px-3 py-2.5 text-[#3A3129]">
                      {text(bank.usdSupport, lang)}
                    </td>
                    <td className="px-3 py-2.5 text-[#3A3129]">
                      {text(bank.idOnly, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[10px] leading-5 text-[#6B5B45]">
            {t.scoreNote}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={share}
              className="min-h-[40px] rounded-full border border-[#0C5A46] bg-white px-4 py-2.5 text-xs font-black text-[#0C5A46] transition hover:bg-[#0C5A46] hover:text-white"
            >
              {t.share}
            </button>
            <button
              type="button"
              onClick={copy}
              className="min-h-[40px] rounded-full border border-[#D9D0BE] bg-white px-4 py-2.5 text-xs font-bold text-[#5E6B66] transition hover:border-[#C89B3C]"
            >
              {copied ? t.copied : t.copy}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
