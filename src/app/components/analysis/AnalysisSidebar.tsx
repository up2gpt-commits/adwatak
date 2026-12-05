import { APP_DOWNLOAD_URL } from "./config";
import {
  formatDateLong,
  formatDateShort,
  formatDateTime,
  formatPercent,
} from "./format";
import type { AnalysisReport } from "./types";
import {
  Badge,
  CtaCard,
  Money,
  ProgressBar,
  cx,
} from "./ui";

function ScenarioCard({ report }: { report: AnalysisReport }) {
  return (
    <section className="rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,59,46,0.22)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B3B2E]">
            السيناريوهات المحتملة
          </h2>
          <p className="mt-1 text-[11px] text-[#77685A]">
            تقديرات احتمالية — ليست ضمانًا
          </p>
        </div>
        <Badge tone="neutral">مجموع 100%</Badge>
      </div>

      <div className="mt-5 space-y-4">
        {report.scenarios.map((scenario) => {
          const up = scenario.label.includes("صعود") || scenario.label.includes("اختراق");
          const down = scenario.label.includes("تصحيح") || scenario.label.includes("هبوط");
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
                label={`احتمال ${scenario.label}`}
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

function LevelsCard({ report }: { report: AnalysisReport }) {
  return (
    <section className="rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,59,46,0.22)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B3B2E]">
            المستويات الفنية
          </h2>
          <p className="mt-1 text-[11px] text-[#77685A]">
            محسوبة من شمعة {formatDateShort(report.snapshot.candleDate)}
          </p>
        </div>
        <Badge tone="neutral">عيار 21</Badge>
      </div>

      <div className="mt-4 rounded-2xl bg-[#0B3B2E] px-4 py-3 text-white">
        <div className="text-[10px] text-white/50">السعر الحالي</div>
        <div className="mt-1 text-lg font-extrabold">
          <Money
            value={report.snapshot.currentEgp21}
            symbol="ج.م"
            position="after"
            className="text-white"
          />
        </div>
        <div className="mt-1 text-[10px] text-white/50">
          التغير اليومي{" "}
          <span className="font-semibold text-white/70">
            {formatPercent(report.snapshot.changePercent)}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        {report.levels.map((level) => {
          const tone =
            level.kind === "support"
              ? "bg-emerald-500"
              : level.kind === "resistance"
                ? "bg-rose-500"
                : "bg-[#C9A24B]";
          return (
            <div
              key={`${level.label}-${level.value}`}
              className="flex items-center justify-between gap-3 rounded-xl px-1 py-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2 text-[#77685A]">
                <span
                  className={cx("h-1.5 w-1.5 shrink-0 rounded-full", tone)}
                  aria-hidden="true"
                />
                <span className="truncate">{level.label}</span>
              </div>
              <span className="shrink-0 font-bold tabular-nums text-[#0B3B2E]">
                <Money
                  value={level.value}
                  symbol="ج.م"
                  position="after"
                />
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[10px] leading-5 text-[#77685A]">
        آخر شمعة مكتملة: {formatDateLong(report.snapshot.candleDate)}
      </p>
    </section>
  );
}

export function AnalysisSidebar({ report }: { report: AnalysisReport }) {
  return (
    <aside className="space-y-4">
      <ScenarioCard report={report} />
      <LevelsCard report={report} />
      <CtaCard href={APP_DOWNLOAD_URL} />
      <div className="rounded-2xl border border-[#0B3B2E]/10 bg-[#F7F3EC] px-4 py-3 text-[10px] leading-5 text-[#77685A]">
        التقرير القادم: {formatDateTime(report.nextExpectedAt)} بتوقيت القاهرة.
        الويكند والأعياد الأمريكية: لا يوجد تقرير جديد، ويظل آخر تقرير متاحًا.
      </div>
    </aside>
  );
}
