-- D1 schema for the daily analysis worker.
-- The report payload is stored as JSON so the API contract can evolve without
-- a schema migration for every editorial field.

CREATE TABLE IF NOT EXISTS daily_reports (
  id TEXT PRIMARY KEY,
  report_date TEXT NOT NULL,
  lang TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'generating'
    CHECK (status IN ('generating', 'published', 'failed')),
  slug TEXT NOT NULL,
  headline TEXT NOT NULL DEFAULT '',
  verdict TEXT NOT NULL DEFAULT 'NEUTRAL'
    CHECK (verdict IN ('BULLISH', 'BEARISH', 'NEUTRAL')),
  confidence INTEGER NOT NULL DEFAULT 0,
  summary TEXT NOT NULL DEFAULT '',
  payload_json TEXT NOT NULL DEFAULT '{}',
  is_fallback INTEGER NOT NULL DEFAULT 0,
  data_quality TEXT NOT NULL DEFAULT 'ok',
  model TEXT,
  prompt_version TEXT,
  tokens_in INTEGER,
  tokens_out INTEGER,
  published_at TEXT,
  locked_until TEXT,
  last_error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (report_date, lang)
);

CREATE INDEX IF NOT EXISTS idx_daily_reports_latest
  ON daily_reports (lang, status, report_date DESC);

CREATE INDEX IF NOT EXISTS idx_daily_reports_archive
  ON daily_reports (lang, status, report_date DESC, published_at DESC);

CREATE TABLE IF NOT EXISTS generation_runs (
  id TEXT PRIMARY KEY,
  report_date TEXT NOT NULL,
  lang TEXT NOT NULL,
  trigger TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'running'
    CHECK (status IN ('running', 'success', 'failed', 'skipped')),
  started_at TEXT NOT NULL,
  finished_at TEXT,
  duration_ms INTEGER,
  data_quality TEXT,
  tokens_in INTEGER,
  tokens_out INTEGER,
  error TEXT
);

CREATE INDEX IF NOT EXISTS idx_generation_runs_recent
  ON generation_runs (started_at DESC);
