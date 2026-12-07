import type { ComponentType } from "react";
import type { AnalysisLang, AnalysisReport, AnalysisSection } from "./types";
import {
  ChartIcon,
  GaugeIcon,
  GlobeIcon,
  MoodIcon,
  ProgressBar,
  ScorePill,
  getScoreTone,
} from "./ui";

type IconComponent = ComponentType<{ className?: string }>;

const sectionIcons: Record<keyof AnalysisReport["sections"], IconComponent> = {
  technical: ChartIcon,
  fundamental: GlobeIcon,
  sentiment: MoodIcon,
  quantitative: GaugeIcon,
};

const sectionIds: Record<keyof AnalysisReport["sections"], string> = {
  technical: "analysis-technical",
  fundamental: "analysis-fundamental",
  sentiment: "analysis-sentiment",
  quantitative: "analysis-quantitative",
};

function SectionCard({
  id,
  title,
  section,
  icon: Icon,
  subtitle,
  lang,
}: {
  id: string;
  title: string;
  section: AnalysisSection;
  icon: IconComponent;
  subtitle?: string;
  lang: AnalysisLang;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,59,46,0.22)] sm:p-6"
      aria-labelledby={`${id}-title`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#C9A24B]/10 text-[#8A6A1F]">
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2
              id={`${id}-title`}
              className="text-lg font-extrabold leading-tight text-[#0B3B2E]"
            >
              {title}
            </h2>
            {subtitle ? (
              <div className="mt-0.5 text-[10px] font-medium text-[#77685A]">
                {subtitle}
              </div>
            ) : null}
          </div>
        </div>
        <ScorePill score={section.score} />
      </div>

      <ProgressBar
        value={section.score}
        tone={getScoreTone(section.score)}
        className="mt-4 h-1.5"
        label={lang === "en" ? `${title} score` : `قوة ${title}`}
      />

      <div className="mt-4 flex gap-3 rounded-2xl bg-[#F7F3EC] p-4">
        <span
          className="mt-0.5 w-1 shrink-0 rounded-full bg-[#C9A24B]"
          aria-hidden="true"
        />
        <p className="text-sm leading-7 text-[#5E5245]">{section.summary}</p>
      </div>

      <ul className="mt-4 space-y-2.5">
        {section.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2.5 text-sm leading-7 text-[#3F382F]">
            <span
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A24B]"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AnalysisSections({
  report,
  lang = "ar",
}: {
  report: AnalysisReport;
  lang?: AnalysisLang;
}) {
  const keys: Array<keyof AnalysisReport["sections"]> = [
    "technical",
    "fundamental",
    "sentiment",
    "quantitative",
  ];

  return (
    <div className="space-y-4">
      {keys.map((key) => {
        const section = report.sections[key];
        const sentiment =
          key === "sentiment" && typeof section.sentimentScore === "number"
            ? lang === "en"
              ? `Sentiment index ${section.sentimentScore > 0 ? "+" : ""}${section.sentimentScore}`
              : `مؤشر المشاعر ${section.sentimentScore > 0 ? "+" : ""}${section.sentimentScore}`
            : undefined;

        return (
          <SectionCard
            key={key}
            id={sectionIds[key]}
            title={section.title}
            section={section}
            icon={sectionIcons[key]}
            subtitle={sentiment}
            lang={lang}
          />
        );
      })}
    </div>
  );
}
