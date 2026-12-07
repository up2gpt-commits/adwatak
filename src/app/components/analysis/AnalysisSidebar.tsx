import { APP_DOWNLOAD_URL } from "./config";
import { formatDateTime } from "./format";
import { LevelsCard } from "./LevelsCard";
import type { AnalysisLang, AnalysisReport } from "./types";
import { Badge, CtaCard, ProgressBar, cx } from "./ui";

function ScenarioCard({
  report,
  lang,
}: {
  report: AnalysisReport;
  lang: AnalysisLang;
}) {
  const isEn = lang === "en";
  return (
    <section className="rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,59,46,0.22)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B3B2E]">
            {isEn ? "Possible Scenarios" : "السيناريوهات المحتملة"}
          </h2>
          <p className="mt-1 text-[11px] text-[#77685A]">
            {isEn
              ? "Probabilistic estimates — not guarantees"
              : "تقديرات احتمالية — ليست ضمانًا"}
          </p>
        </div>
        <Badge tone="neutral">{isEn ? "Total 100%" : "مجموع 100%"}</Badge>
      </div>

      <div className="mt-5 space-y-4">
        {report.scenarios.map((scenario) => {
          const lower = scenario.label.toLowerCase();
          const up =
            scenario.label.includes("صعود") ||
            scenario.label.includes("اختراق") ||
            scenario.label.includes("تعافي") ||
            lower.includes("bull") ||
            lower.includes("breakout") ||
            lower.includes("rally");
          const down =
            scenario.label.includes("تصحيح") ||
            scenario.label.includes("هبوط") ||
            lower.includes("bear") ||
            lower.includes("pullback") ||
            lower.includes("drop");
          return (
            <div key={scenario.label}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={cx(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      up ? "bg-emerald-500" : down ? "bg-rose-500" : "bg-[#C9A24B]"
                    )}
                    aria-hidden="true"
                  />
                  <div className="truncate text-xs font-semibold text-[#0B3B2E]">
                    {scenario.label}
                  </div>
                </div>
                <div className="shrink-0 text-xs font-bold tabular-nums text-[#77685A]">
                  {scenario.probability}%
                </div>
              </div>
              <ProgressBar
                value={scenario.probability}
                tone={up ? "green" : down ? "red" : "gold"}
                className="mt-2 h-1.5"
                label={isEn ? `${scenario.label} probability` : `احتمال ${scenario.label}`}
              />
              <p className="mt-2 text-[11px] leading-6 text-[#77685A]">
                {scenario.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function AnalysisSidebar({
  report,
  lang = "ar",
}: {
  report: AnalysisReport;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  return (
    <aside className="space-y-4">
      <ScenarioCard report={report} lang={lang} />
      <LevelsCard report={report} lang={lang} />
      <CtaCard
        href={APP_DOWNLOAD_URL}
        title={isEn ? "Follow Daily Gold Analysis" : "تابع التحليل كل يوم"}
        description={
          isEn
            ? "Get every daily XAU/USD report, live gram prices, and key technical levels in one place."
            : "كل تقرير جديد يوصلك أول ما ينزل، مع الأسعار والمستويات والسيناريوهات في تطبيق جرامك."
        }
        buttonLabel={isEn ? "Get Gramak App" : "حمّل جرامك"}
        note={isEn ? "Free on Google Play." : "متاح على Google Play — مجانًا."}
        lang={lang}
      />
      <div className="rounded-2xl border border-[#0B3B2E]/10 bg-[#F7F3EC] px-4 py-3 text-[10px] leading-5 text-[#77685A]">
        {isEn
          ? `Next report: ${formatDateTime(report.nextExpectedAt, "en")}. No new reports on weekends or US market holidays.`
          : `التقرير القادم: ${formatDateTime(report.nextExpectedAt, "ar")} بتوقيت القاهرة. الويكند والأعياد الأمريكية: لا يوجد تقرير جديد، ويظل آخر تقرير متاحًا.`}
      </div>
    </aside>
  );
}
