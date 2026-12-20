import {
  REPORT_LANG,
  modelName,
  promptVersion,
  siteUrl,
} from "../config";
import { reportSchema, type AiPayloadParsed } from "../schema";
import type {
  AnalysisLang,
  AnalysisReport,
  AnalysisScenario,
  AnalysisSection,
  AnalysisSections,
  Env,
  GenerationTrigger,
  MarketBundle,
} from "../types";
import { callDeepSeek } from "./deepseek";
import { buildFallbackPayload } from "./fallback";
import {
  buildLevels,
  buildSnapshot,
} from "./indicators";
import { isComexTradingDay, nextExpectedAt as nextExpectedIso } from "./holidays";
import { loadMarketBundle } from "./market-data";
import { buildAnalysisPrompt, buildEnglishAnalysisPrompt } from "./prompt";
import { sendReportPush, type PushOutcome } from "./push";
import {
  acquireReportLock,
  finishGenerationRun,
  markReportFailed,
  publishReport,
  startGenerationRun,
} from "./repository";
import { nyDateKey } from "./time";

export interface GenerateOptions {
  now?: Date;
  date?: string;
  lang?: AnalysisLang;
  trigger: GenerationTrigger;
  force?: boolean;
  /** Backfills/administrative runs can publish without notifying app users. */
  skipPush?: boolean;
}

export interface GenerateResult {
  status: "success" | "skipped" | "failed";
  reason?: string;
  report?: AnalysisReport;
  runId?: string;
  dataQuality?: string;
  error?: string;
  push?: PushOutcome;
}

function section(
  title: string,
  payload: AiPayloadParsed["technical"],
  sentiment = false
): AnalysisSection {
  return {
    title,
    summary: payload.summary,
    bullets: payload.bullets,
    score: clamp(payload.score, 0, 100),
    ...(sentiment
      ? { sentimentScore: clamp(payload.sentimentScore ?? 0, -100, 100) }
      : {}),
  };
}

function sectionsFrom(
  payload: AiPayloadParsed,
  lang: AnalysisLang
): AnalysisSections {
  const titles =
    lang === "en"
      ? {
          technical: "Technical Analysis",
          fundamental: "Fundamental Analysis",
          sentiment: "Market Sentiment",
          quantitative: "Quantitative Outlook",
        }
      : {
          technical: "التحليل الفني",
          fundamental: "التحليل الأساسي",
          sentiment: "المشاعر والمعنويات",
          quantitative: "التحليل الكمي",
        };
  return {
    technical: section(titles.technical, payload.technical),
    fundamental: section(titles.fundamental, payload.fundamental),
    sentiment: section(titles.sentiment, payload.sentiment, true),
    quantitative: section(titles.quantitative, payload.quantitative),
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function normalizeScenarios(
  scenarios: AnalysisScenario[]
): AnalysisScenario[] {
  const cleaned = scenarios
    .map((scenario) => ({
      ...scenario,
      probability: clamp(Math.round(scenario.probability), 0, 100),
    }))
    .filter((scenario) => scenario.label.trim().length > 0);

  if (cleaned.length === 0) return [];

  let total = cleaned.reduce((sum, scenario) => sum + scenario.probability, 0);
  if (total <= 0) {
    const equal = Math.floor(100 / cleaned.length);
    cleaned.forEach((scenario) => {
      scenario.probability = equal;
    });
    total = equal * cleaned.length;
  }

  if (total !== 100) {
    const scaled = cleaned.map((scenario) => ({
      ...scenario,
      probability: Math.max(
        0,
        Math.round((scenario.probability / total) * 100)
      ),
    }));
    const scaledTotal = scaled.reduce(
      (sum, scenario) => sum + scenario.probability,
      0
    );
    const last = scaled.at(-1);
    if (last) last.probability += 100 - scaledTotal;
    return scaled;
  }

  return cleaned;
}

function uniqueSources(values: string[]): string[] {
  return [
    ...new Set(
      values
        .map((value) => value.trim())
        .filter(
          (value) =>
            value.length > 0 && value.toLowerCase() !== "unavailable"
        )
    ),
  ];
}

export function buildReport(
  env: Env,
  input: {
    date: string;
    lang: AnalysisLang;
    payload: AiPayloadParsed;
    snapshot: AnalysisReport["snapshot"];
    levels: AnalysisReport["levels"];
    bundle: MarketBundle;
    isFallback: boolean;
    publishedAt: string;
  }
): AnalysisReport {
  const {
    payload,
    snapshot,
    levels,
    bundle,
    date,
    lang,
    isFallback,
    publishedAt,
  } = input;

  const scenarios = normalizeScenarios(payload.scenarios);
  const sources = uniqueSources([
    bundle.gold.source,
    bundle.fx.source,
    bundle.news.source,
    isFallback ? "Adwatak fallback" : "Adwatak Research",
  ]);

  return {
    schemaVersion: 1,
    date,
    lang,
    headline: payload.headline,
    verdict: payload.verdict,
    confidence: clamp(Math.round(payload.confidence), 0, 100),
    summary: payload.summary,
    snapshot,
    levels,
    sections: sectionsFrom(payload, lang),
    scenarios,
    actionPlan: payload.actionPlan,
    risks: payload.risks,
    news: bundle.news.items,
    sources,
    isFallback,
    publishedAt,
    url: `${siteUrl(env)}${lang === "en" ? "/en/analysis" : "/analysis"}/${date}`,
    nextExpectedAt: nextExpectedIso(date),
  };
}

export async function generateDailyReport(
  env: Env,
  options: GenerateOptions
): Promise<GenerateResult> {
  const now = options.now || new Date();
  const date = options.date || nyDateKey(now);
  const lang = options.lang ?? REPORT_LANG;
  const force = options.force || false;

  if (!force && !isComexTradingDay(date)) {
    return {
      status: "skipped",
      reason: "weekend-or-holiday",
    };
  }

  const lock = await acquireReportLock(env, date, lang, force, now);
  if (!lock.acquired) {
    return {
      status: "skipped",
      reason: lock.reason,
    };
  }

  const runId = await startGenerationRun(env, {
    date,
    lang,
    trigger: options.trigger,
  });
  const startedAt = Date.now();

  try {
    const bundle = await loadMarketBundle(env, lang);
    const snapshot = buildSnapshot(
      bundle,
      date,
      bundle.gold.current,
      bundle.fx.current
    );
    const levels = buildLevels(snapshot);

    const prompt =
      lang === "en"
        ? buildEnglishAnalysisPrompt(date, snapshot, levels, bundle.news.items)
        : buildAnalysisPrompt(date, snapshot, levels, bundle.news.items);
    const ai = await callDeepSeek(env, prompt);
    if (!ai.payload && lang === "en") {
      // Never publish an Arabic deterministic fallback as an English report.
      // The public /en/analysis page has its own English fallback state.
      throw new Error("English AI generation failed; English report not published");
    }
    const payload =
      ai.payload || buildFallbackPayload(snapshot, levels, bundle.news.items);
    const isFallback = !ai.payload;

    const report = buildReport(env, {
      date,
      lang,
      payload,
      snapshot,
      levels,
      bundle,
      isFallback,
      publishedAt: now.toISOString(),
    });

    const validated = reportSchema.safeParse(report);
    if (!validated.success) {
      throw new Error(
        `Generated report failed schema validation: ${validated.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join("; ")}`
      );
    }

    await publishReport(env, report, {
      dataQuality: bundle.dataQuality,
      model: ai.payload ? modelName(env) : "deterministic-fallback",
      promptVersion: `${promptVersion(env)}${lang === "en" ? "-en" : ""}`,
      tokensIn: ai.tokensIn,
      tokensOut: ai.tokensOut,
    });

    // FCM is event-based: one push per published report. Arabic and English
    // have separate topics, and each app subscribes only to its UI language.
    let push: PushOutcome | undefined;
    if (options.skipPush) {
      push = { status: "skipped", reason: "admin-skip-push" };
    } else {
      try {
        push = await sendReportPush(env, report);
        if (push.status === "failed") {
          console.warn("Daily analysis FCM push failed", push.error);
        }
      } catch (pushError) {
        console.warn(
          "Daily analysis FCM push threw unexpectedly",
          String(pushError)
        );
        push = {
          status: "failed",
          error:
            pushError instanceof Error
              ? pushError.message
              : String(pushError),
        };
      }
    }

    await finishGenerationRun(env, runId, {
      status: "success",
      durationMs: Date.now() - startedAt,
      dataQuality: bundle.dataQuality,
      tokensIn: ai.tokensIn,
      tokensOut: ai.tokensOut,
    });

    return {
      status: "success",
      report,
      runId,
      dataQuality: bundle.dataQuality,
      push,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    await markReportFailed(env, date, lang, message);
    await finishGenerationRun(env, runId, {
      status: "failed",
      durationMs: Date.now() - startedAt,
      error: message,
    });
    console.error("Daily analysis generation failed", message);
    return {
      status: "failed",
      runId,
      error: message,
    };
  }
}
