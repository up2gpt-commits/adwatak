import {
  REPORT_LANG,
  modelName,
  promptVersion,
  siteUrl,
} from "../config";
import { reportSchema, type AiPayloadParsed } from "../schema";
import type {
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
import { buildAnalysisPrompt } from "./prompt";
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
  trigger: GenerationTrigger;
  force?: boolean;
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

function sectionsFrom(payload: AiPayloadParsed): AnalysisSections {
  return {
    technical: section("التحليل الفني", payload.technical),
    fundamental: section("التحليل الأساسي", payload.fundamental),
    sentiment: section("المشاعر والمعنويات", payload.sentiment, true),
    quantitative: section("التحليل الكمي", payload.quantitative),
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
    payload: AiPayloadParsed;
    snapshot: AnalysisReport["snapshot"];
    levels: AnalysisReport["levels"];
    bundle: MarketBundle;
    isFallback: boolean;
    publishedAt: string;
  }
): AnalysisReport {
  const { payload, snapshot, levels, bundle, date, isFallback, publishedAt } =
    input;

  const scenarios = normalizeScenarios(payload.scenarios);
  const sources = uniqueSources([
    bundle.gold.source,
    bundle.fx.source,
    bundle.news.source,
    isFallback ? "Adwatak fallback" : "DeepSeek",
  ]);

  return {
    schemaVersion: 1,
    date,
    lang: REPORT_LANG,
    headline: payload.headline,
    verdict: payload.verdict,
    confidence: clamp(Math.round(payload.confidence), 0, 100),
    summary: payload.summary,
    snapshot,
    levels,
    sections: sectionsFrom(payload),
    scenarios,
    actionPlan: payload.actionPlan,
    risks: payload.risks,
    news: bundle.news.items,
    sources,
    isFallback,
    publishedAt,
    url: `${siteUrl(env)}/analysis/${date}`,
    nextExpectedAt: nextExpectedIso(date),
  };
}

export async function generateDailyReport(
  env: Env,
  options: GenerateOptions
): Promise<GenerateResult> {
  const now = options.now || new Date();
  const date = options.date || nyDateKey(now);
  const force = options.force || false;

  if (!force && !isComexTradingDay(date)) {
    return {
      status: "skipped",
      reason: "weekend-or-holiday",
    };
  }

  const lock = await acquireReportLock(env, date, REPORT_LANG, force, now);
  if (!lock.acquired) {
    return {
      status: "skipped",
      reason: lock.reason,
    };
  }

  const runId = await startGenerationRun(env, {
    date,
    lang: REPORT_LANG,
    trigger: options.trigger,
  });
  const startedAt = Date.now();

  try {
    const bundle = await loadMarketBundle(env);
    const snapshot = buildSnapshot(
      bundle,
      date,
      bundle.gold.current,
      bundle.fx.current
    );
    const levels = buildLevels(snapshot);

    const prompt = buildAnalysisPrompt(
      date,
      snapshot,
      levels,
      bundle.news.items
    );
    const ai = await callDeepSeek(env, prompt);
    const payload = ai.payload || buildFallbackPayload(snapshot, levels, bundle.news.items);
    const isFallback = !ai.payload;

    const report = buildReport(env, {
      date,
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
      promptVersion: promptVersion(env),
      tokensIn: ai.tokensIn,
      tokensOut: ai.tokensOut,
    });

    // FCM is event-based: one push per published report. A push failure is
    // recorded in D1 but must not undo a successful publication.
    let push: PushOutcome | undefined;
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
    await markReportFailed(env, date, REPORT_LANG, message);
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
