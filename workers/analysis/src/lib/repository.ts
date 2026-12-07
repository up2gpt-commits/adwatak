import {
  ARCHIVE_MAX_LIMIT,
  KV_KEYS,
  LOCK_MINUTES,
  REPORT_LANG,
  siteUrl,
} from "../config";
import { reportSchema } from "../schema";
import type {
  AnalysisArchiveItem,
  AnalysisArchiveResponse,
  AnalysisLang,
  AnalysisReport,
  Env,
  GenerationRun,
  GenerationRunRow,
  GenerationStatus,
  GenerationTrigger,
  ReportPushState,
  ReportRow,
} from "../types";

export interface LockDecisionInput {
  status: "generating" | "published" | "failed" | null;
  lockedUntil: string | null;
  force: boolean;
  now: Date;
}

export type LockDecision =
  | "acquire"
  | "skip-published"
  | "skip-locked";

export function decideLock(input: LockDecisionInput): LockDecision {
  if (!input.status) return "acquire";
  if (input.status === "generating" && input.lockedUntil) {
    const lock = new Date(input.lockedUntil).getTime();
    if (Number.isFinite(lock) && lock > input.now.getTime()) {
      return "skip-locked";
    }
  }
  if (input.force) return "acquire";
  if (input.status === "published") return "skip-published";
  return "acquire";
}

export function reportId(date: string, lang: AnalysisLang): string {
  return `${date}-${lang}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

function lockUntilIso(now: Date): string {
  return new Date(now.getTime() + LOCK_MINUTES * 60_000).toISOString();
}

function parseReport(payload: string): AnalysisReport | null {
  try {
    const parsed = reportSchema.safeParse(JSON.parse(payload));
    return parsed.success ? (parsed.data as AnalysisReport) : null;
  } catch {
    return null;
  }
}

export async function getPublishedReport(
  env: Env,
  date: string,
  lang: AnalysisLang = REPORT_LANG
): Promise<AnalysisReport | null> {
  try {
    const cached = (await env.CACHE.get(
      KV_KEYS.report(date, lang),
      "json"
    )) as AnalysisReport | null;
    if (cached) {
      const parsed = reportSchema.safeParse(cached);
      if (parsed.success) return parsed.data as AnalysisReport;
    }
  } catch {
    // KV is an optimization; D1 is authoritative.
  }

  const row = await env.DB.prepare(
    `SELECT payload_json FROM daily_reports
     WHERE report_date = ? AND lang = ? AND status = 'published'
     LIMIT 1`
  )
    .bind(date, lang)
    .first<{ payload_json: string }>();

  return row?.payload_json ? parseReport(row.payload_json) : null;
}

export async function getLatestPublishedReport(
  env: Env,
  lang: AnalysisLang = REPORT_LANG
): Promise<AnalysisReport | null> {
  let cached: AnalysisReport | null = null;
  try {
    const raw = (await env.CACHE.get(
      KV_KEYS.latest(lang),
      "json"
    )) as AnalysisReport | null;
    if (raw) {
      const parsed = reportSchema.safeParse(raw);
      if (parsed.success) cached = parsed.data as AnalysisReport;
    }
  } catch {
    // Fall through to D1.
  }

  const row = await env.DB.prepare(
    `SELECT report_date, payload_json FROM daily_reports
     WHERE lang = ? AND status = 'published'
     ORDER BY report_date DESC
     LIMIT 1`
  )
    .bind(lang)
    .first<{ report_date: string; payload_json: string }>();

  const fromDb = row?.payload_json ? parseReport(row.payload_json) : null;

  // D1 is authoritative. KV may be temporarily stale if a write failed.
  if (cached && fromDb) {
    if (cached.date !== fromDb.date) {
      return cached.date > fromDb.date ? cached : fromDb;
    }
    return cached.publishedAt >= fromDb.publishedAt ? cached : fromDb;
  }
  return cached || fromDb;
}

export async function getLastPublishedDate(
  env: Env,
  lang: AnalysisLang = REPORT_LANG
): Promise<string | null> {
  const row = await env.DB.prepare(
    `SELECT MAX(report_date) AS last_date
     FROM daily_reports
     WHERE lang = ? AND status = 'published'`
  )
    .bind(lang)
    .first<{ last_date: string | null }>();
  return row?.last_date || null;
}

export async function getArchivePage(
  env: Env,
  lang: AnalysisLang,
  page: number,
  limit: number
): Promise<AnalysisArchiveResponse> {
  const safePage = Math.max(1, Math.floor(page));
  const safeLimit = Math.max(1, Math.min(ARCHIVE_MAX_LIMIT, Math.floor(limit)));
  const offset = (safePage - 1) * safeLimit;

  const countRow = await env.DB.prepare(
    `SELECT COUNT(*) AS total
     FROM daily_reports
     WHERE lang = ? AND status = 'published'`
  )
    .bind(lang)
    .first<{ total: number }>();
  const total = countRow?.total || 0;

  const rows = await env.DB.prepare(
    `SELECT report_date, lang, headline, verdict, confidence, summary,
            published_at, is_fallback
     FROM daily_reports
     WHERE lang = ? AND status = 'published'
     ORDER BY report_date DESC
     LIMIT ? OFFSET ?`
  )
    .bind(lang, safeLimit, offset)
    .all<{
      report_date: string;
      lang: string;
      headline: string;
      verdict: AnalysisReport["verdict"];
      confidence: number;
      summary: string;
      published_at: string | null;
      is_fallback: number;
    }>();

  const items: AnalysisArchiveItem[] = (rows.results || []).map((row) => ({
    date: row.report_date,
    lang: row.lang as AnalysisLang,
    headline: row.headline,
    verdict: row.verdict,
    confidence: row.confidence,
    summary: row.summary,
    publishedAt: row.published_at || "",
    isFallback: row.is_fallback === 1,
    url: `${siteUrl(env)}${lang === "en" ? "/en/analysis" : "/analysis"}/${row.report_date}`,
  }));

  return {
    schemaVersion: 1,
    items,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      hasMore: offset + safeLimit < total,
    },
  };
}

export async function acquireReportLock(
  env: Env,
  date: string,
  lang: AnalysisLang,
  force: boolean,
  now: Date
): Promise<{ acquired: boolean; reason: string }> {
  const id = reportId(date, lang);
  const timestamp = now.toISOString();
  const lock = lockUntilIso(now);

  const inserted = await env.DB.prepare(
    `INSERT OR IGNORE INTO daily_reports
      (id, report_date, lang, status, slug, payload_json, created_at, updated_at, locked_until)
     VALUES (?, ?, ?, 'generating', ?, '{}', ?, ?, ?)`
  )
    .bind(id, date, lang, date, timestamp, timestamp, lock)
    .run();

  if ((inserted.meta.changes || 0) > 0) {
    return { acquired: true, reason: "new-lock" };
  }

  const existing = await env.DB.prepare(
    `SELECT status, locked_until FROM daily_reports WHERE id = ? LIMIT 1`
  )
    .bind(id)
    .first<{ status: ReportRow["status"]; locked_until: string | null }>();

  const decision = decideLock({
    status: existing?.status || null,
    lockedUntil: existing?.locked_until || null,
    force,
    now,
  });

  if (decision !== "acquire") {
    return { acquired: false, reason: decision };
  }

  const condition = force
    ? ""
    : `AND (status != 'generating' OR locked_until IS NULL OR locked_until < ?)`;
  const statement = env.DB.prepare(
    `UPDATE daily_reports
     SET status = 'generating', locked_until = ?, last_error = NULL, updated_at = ?
     WHERE id = ? ${condition}`
  );
  const bound = force
    ? statement.bind(lock, timestamp, id)
    : statement.bind(lock, timestamp, id, timestamp);
  const updated = await bound.run();

  if ((updated.meta.changes || 0) > 0) {
    return { acquired: true, reason: "reclaimed" };
  }

  return { acquired: false, reason: "skip-locked" };
}

export async function publishReport(
  env: Env,
  report: AnalysisReport,
  details: {
    dataQuality: string;
    model: string;
    promptVersion: string;
    tokensIn: number;
    tokensOut: number;
  }
): Promise<void> {
  const id = reportId(report.date, report.lang);
  const timestamp = nowIso();

  await env.DB.prepare(
    `UPDATE daily_reports SET
       status = 'published',
       headline = ?,
       verdict = ?,
       confidence = ?,
       summary = ?,
       payload_json = ?,
       is_fallback = ?,
       data_quality = ?,
       model = ?,
       prompt_version = ?,
       tokens_in = ?,
       tokens_out = ?,
       published_at = ?,
       locked_until = NULL,
       last_error = NULL,
       updated_at = ?
     WHERE id = ?`
  )
    .bind(
      report.headline,
      report.verdict,
      report.confidence,
      report.summary,
      JSON.stringify(report),
      report.isFallback ? 1 : 0,
      details.dataQuality,
      details.model,
      details.promptVersion,
      details.tokensIn,
      details.tokensOut,
      report.publishedAt,
      timestamp,
      id
    )
    .run();

  try {
    const writes = [
      env.CACHE.put(KV_KEYS.report(report.date, report.lang), JSON.stringify(report)),
    ];

    // Backfilling an older date must never replace the latest-report cache.
    // D1 is authoritative, but keeping this key correct avoids an unnecessary
    // D1 read on every /latest request.
    const latest = await env.DB.prepare(
      `SELECT MAX(report_date) AS last_date FROM daily_reports
       WHERE lang = ? AND status = 'published'`
    )
      .bind(report.lang)
      .first<{ last_date: string | null }>();

    if (!latest?.last_date || report.date >= latest.last_date) {
      writes.push(
        env.CACHE.put(KV_KEYS.latest(report.lang), JSON.stringify(report))
      );
    }

    await Promise.all(writes);
  } catch (error) {
    // D1 is the source of truth. A KV outage must not mark a published report
    // as failed; the next read can fall back to D1.
    console.warn("KV publish cache failed", String(error));
  }
}

export async function markReportFailed(
  env: Env,
  date: string,
  lang: AnalysisLang,
  error: string
): Promise<void> {
  await env.DB.prepare(
    `UPDATE daily_reports
     SET status = 'failed', locked_until = NULL, last_error = ?, updated_at = ?
     WHERE id = ?`
  )
    .bind(error.slice(0, 1000), nowIso(), reportId(date, lang))
    .run();
}

export async function startGenerationRun(
  env: Env,
  input: {
    date: string;
    lang: AnalysisLang;
    trigger: GenerationTrigger;
  }
): Promise<string> {
  const id = crypto.randomUUID();
  await env.DB.prepare(
    `INSERT INTO generation_runs
      (id, report_date, lang, trigger, status, started_at)
     VALUES (?, ?, ?, ?, 'running', ?)`
  )
    .bind(id, input.date, input.lang, input.trigger, nowIso())
    .run();
  return id;
}

export async function finishGenerationRun(
  env: Env,
  id: string,
  input: {
    status: GenerationStatus;
    durationMs: number;
    dataQuality?: string;
    tokensIn?: number;
    tokensOut?: number;
    error?: string;
  }
): Promise<void> {
  await env.DB.prepare(
    `UPDATE generation_runs SET
       status = ?,
       finished_at = ?,
       duration_ms = ?,
       data_quality = ?,
       tokens_in = ?,
       tokens_out = ?,
       error = ?
     WHERE id = ?`
  )
    .bind(
      input.status,
      nowIso(),
      input.durationMs,
      input.dataQuality || null,
      input.tokensIn || 0,
      input.tokensOut || 0,
      input.error ? input.error.slice(0, 1000) : null,
      id
    )
    .run();
}

export async function getLatestRun(env: Env): Promise<GenerationRun | null> {
  const row = await env.DB.prepare(
    `SELECT * FROM generation_runs ORDER BY started_at DESC LIMIT 1`
  ).first<GenerationRunRow>();
  if (!row) return null;
  return {
    id: row.id,
    reportDate: row.report_date,
    lang: row.lang as AnalysisLang,
    trigger: row.trigger as GenerationTrigger,
    status: row.status as GenerationStatus,
    startedAt: row.started_at,
    finishedAt: row.finished_at || undefined,
    durationMs: row.duration_ms || undefined,
    dataQuality: row.data_quality || undefined,
    tokensIn: row.tokens_in || undefined,
    tokensOut: row.tokens_out || undefined,
    error: row.error || undefined,
  };
}

export async function countPublishedReports(
  env: Env,
  lang: AnalysisLang = REPORT_LANG
): Promise<number> {
  const row = await env.DB.prepare(
    `SELECT COUNT(*) AS total FROM daily_reports
     WHERE lang = ? AND status = 'published'`
  )
    .bind(lang)
    .first<{ total: number }>();
  return row?.total || 0;
}

export async function getPushState(
  env: Env,
  date: string,
  lang: AnalysisLang = REPORT_LANG
): Promise<ReportPushState> {
  const row = await env.DB.prepare(
    `SELECT push_sent_at, push_error FROM daily_reports
     WHERE report_date = ? AND lang = ?
     LIMIT 1`
  )
    .bind(date, lang)
    .first<{ push_sent_at: string | null; push_error: string | null }>();

  return {
    sentAt: row?.push_sent_at || null,
    error: row?.push_error || null,
  };
}

export async function markPushSent(
  env: Env,
  date: string,
  lang: AnalysisLang,
  sentAt: string
): Promise<void> {
  await env.DB.prepare(
    `UPDATE daily_reports
     SET push_sent_at = ?, push_error = NULL, updated_at = ?
     WHERE report_date = ? AND lang = ?`
  )
    .bind(sentAt, nowIso(), date, lang)
    .run();
}

export async function markPushFailed(
  env: Env,
  date: string,
  lang: AnalysisLang,
  error: string
): Promise<void> {
  await env.DB.prepare(
    `UPDATE daily_reports
     SET push_error = ?, updated_at = ?
     WHERE report_date = ? AND lang = ?`
  )
    .bind(error.slice(0, 1000), nowIso(), date, lang)
    .run();
}
