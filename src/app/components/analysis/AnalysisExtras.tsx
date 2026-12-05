import { ANALYSIS_DISCLAIMER, ANALYSIS_SOURCES_NOTE } from "./config";
import { formatDateTime } from "./format";
import type { AnalysisReport } from "./types";
import {
  Badge,
  ExternalLinkIcon,
  NewsIcon,
  ShieldIcon,
  SparkIcon,
} from "./ui";

function ActionPlanCard({ report }: { report: AnalysisReport }) {
  return (
    <section className="rounded-3xl border border-[#0B3B2E]/10 bg-[#EEF6F1] p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[#0B3B2E] text-[#E9CB84]">
          <SparkIcon className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-[#0B3B2E]">خطة اليوم</h2>
          <p className="text-[10px] text-[#5E7268]">خطوات عملية للمشتري والبائع</p>
        </div>
      </div>

      <ol className="mt-4 space-y-3">
        {report.actionPlan.map((item, index) => (
          <li key={item} className="flex gap-3 text-sm leading-7 text-[#2F4A3E]">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0B3B2E] text-[10px] font-bold text-white">
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function RisksCard({ report }: { report: AnalysisReport }) {
  return (
    <section className="rounded-3xl border border-rose-200 bg-rose-50/70 p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-rose-100 text-rose-700">
          <ShieldIcon className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-rose-900">المخاطر</h2>
          <p className="text-[10px] text-rose-700/70">نقاط يجب مراقبتها قبل القرار</p>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {report.risks.map((risk) => (
          <li key={risk} className="flex gap-2.5 text-sm leading-7 text-rose-900/80">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
            <span>{risk}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NewsCard({ report }: { report: AnalysisReport }) {
  const news = report.news ?? [];

  return (
    <section id="analysis-news" className="scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C9A24B]">
            <NewsIcon className="h-4 w-4" />
            أخبار السوق
          </div>
          <h2 className="text-2xl font-extrabold text-[#0B3B2E]">
            أهم أخبار الذهب
          </h2>
        </div>
        <Badge tone="neutral">
          {news.length > 0 ? `${news.length} أخبار` : "لا أخبار حديثة"}
        </Badge>
      </div>

      {news.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#0B3B2E]/20 bg-white p-6 text-center">
          <p className="text-sm font-bold text-[#0B3B2E]">
            لا توجد أخبار متاحة من المصدر الآن
          </p>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-6 text-[#77685A]">
            التحليل الحالي مبني على بيانات السوق والمؤشرات الفنية. أخبار الذهب
            تظهر هنا تلقائيًا بمجرد توفرها من المصدر.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {news.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-[#0B3B2E]/10 bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#C9A24B]/50 hover:shadow-[0_16px_40px_-24px_rgba(11,59,46,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge tone="neutral">{item.source}</Badge>
                <span className="text-[10px] text-[#77685A]">
                  {formatDateTime(item.publishedAt)}
                </span>
              </div>
              <div className="mt-3 flex-1 text-sm font-bold leading-7 text-[#1C1915] group-hover:text-[#0B3B2E]">
                {item.title}
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8A6A1F]">
                اقرأ من المصدر
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

function SourcesAndDisclaimer({ report }: { report: AnalysisReport }) {
  const sources = [
    ...new Set(
      (report.sources ?? []).filter(
        (source) => source && source !== "unavailable"
      )
    ),
  ];

  return (
    <section className="rounded-3xl border border-[#0B3B2E]/10 bg-[#F7F3EC] p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-[#0B3B2E]">المصادر:</span>
        {sources.map((source) => (
          <Badge key={source} tone="neutral">
            {source}
          </Badge>
        ))}
      </div>
      <p className="mt-4 text-[11px] leading-6 text-[#77685A]">
        {ANALYSIS_SOURCES_NOTE}
      </p>
      <div className="mt-4 flex gap-2.5 rounded-2xl border border-[#C9A24B]/25 bg-[#C9A24B]/5 p-3.5">
        <span className="mt-0.5 h-4 w-1 shrink-0 rounded-full bg-[#C9A24B]" />
        <p className="text-[11px] leading-6 text-[#77685A]">
          <strong className="font-bold text-[#0B3B2E]">تنبيه مهم:</strong>{" "}
          {ANALYSIS_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}

export function AnalysisExtras({ report }: { report: AnalysisReport }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <ActionPlanCard report={report} />
        <RisksCard report={report} />
      </div>
      <NewsCard report={report} />
      <SourcesAndDisclaimer report={report} />
    </div>
  );
}
