export type AnalysisLang = "ar" | "en";

export type AnalysisVerdict = "BULLISH" | "BEARISH" | "NEUTRAL";

export type AnalysisLevelKind = "support" | "resistance" | "pivot";

export interface AnalysisSnapshot {
  candleDate: string;
  openUsdPerOz: number;
  highUsdPerOz: number;
  lowUsdPerOz: number;
  closeUsdPerOz: number;
  openEgp21: number;
  highEgp21: number;
  lowEgp21: number;
  closeEgp21: number;
  currentEgp21: number;
  changePercent: number;
  change1dPercent: number;
  change7dPercent: number;
  change30dPercent: number;
  ounceUsd: number;
  /** سعر التحويل المحلي المستخدم للذهب (دولار الصاغة = سعر البنك + الفرق المحلي) */
  usdToEgp: number;
  /** سعر الدولار الرسمي في البنك قبل إضافة فرق الصاغة */
  bankUsdToEgp?: number;
  /** فرق دولار الصاغة فوق سعر البنك (جنيه لكل دولار) */
  goldPremiumEgp?: number;
  sma7Egp21: number;
  sma20Egp21: number;
  rsi14: number;
  volatilityPercent: number;
  avgRangePercent: number;
  range30HighEgp21: number;
  range30LowEgp21: number;
}

export interface AnalysisLevel {
  label: string;
  value: number;
  kind: AnalysisLevelKind;
}

export interface AnalysisSection {
  title: string;
  summary: string;
  bullets: string[];
  score: number;
  sentimentScore?: number;
}

export interface AnalysisSections {
  technical: AnalysisSection;
  fundamental: AnalysisSection;
  sentiment: AnalysisSection;
  quantitative: AnalysisSection;
}

export interface AnalysisScenario {
  label: string;
  probability: number;
  description: string;
}

export interface AnalysisNewsItem {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

export interface AnalysisReport {
  schemaVersion: 1;
  date: string;
  lang: AnalysisLang;
  headline: string;
  verdict: AnalysisVerdict;
  confidence: number;
  summary: string;
  snapshot: AnalysisSnapshot;
  levels: AnalysisLevel[];
  sections: AnalysisSections;
  scenarios: AnalysisScenario[];
  actionPlan: string[];
  risks: string[];
  news: AnalysisNewsItem[];
  sources: string[];
  isFallback: boolean;
  publishedAt: string;
  url: string;
  nextExpectedAt: string;
}

export interface AnalysisArchiveItem {
  date: string;
  lang: AnalysisLang;
  headline: string;
  verdict: AnalysisVerdict;
  confidence: number;
  summary: string;
  publishedAt: string;
  isFallback: boolean;
  url: string;
}

export interface AnalysisPagination {
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

export interface AnalysisCacheMeta {
  etag: string;
  maxAge: number;
  staleWhileRevalidate: number;
}

export interface AnalysisResponse {
  schemaVersion: 1;
  report: AnalysisReport;
  meta: {
    generatedAt: string;
    isStale: boolean;
    lastPublishedDate: string;
    cache: AnalysisCacheMeta;
  };
}

export interface AnalysisArchiveResponse {
  schemaVersion: 1;
  items: AnalysisArchiveItem[];
  pagination: AnalysisPagination;
}

export interface AnalysisErrorResponse {
  error: {
    code:
      | "INVALID_LANG"
      | "INVALID_DATE"
      | "INVALID_PAGE"
      | "NOT_FOUND"
      | "INTERNAL_ERROR"
      | "UNAUTHORIZED"
      | "NOT_CONFIGURED"
      | "INVALID_REQUEST"
      | "METHOD_NOT_ALLOWED"
      | "RATE_LIMITED";
    message: string;
  };
}

export interface MarketCandle {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface MarketNewsItem {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

export interface SourcedSeries {
  candles: MarketCandle[];
  current: number;
  source: string;
  degraded: boolean;
  fetchedAt: string;
}

export interface SourcedNews {
  items: MarketNewsItem[];
  source: string;
  degraded: boolean;
  fetchedAt: string;
}

export interface MarketBundle {
  gold: SourcedSeries;
  fx: SourcedSeries;
  news: SourcedNews;
  dataQuality: "ok" | "degraded";
}

export interface AiSectionPayload {
  summary: string;
  bullets: string[];
  score: number;
  sentimentScore?: number;
}

export interface AiPayload {
  headline: string;
  verdict: AnalysisVerdict;
  confidence: number;
  summary: string;
  technical: AiSectionPayload;
  fundamental: AiSectionPayload;
  sentiment: AiSectionPayload;
  quantitative: AiSectionPayload;
  scenarios: AnalysisScenario[];
  actionPlan: string[];
  risks: string[];
}

export type GenerationTrigger =
  | "cron-primary"
  | "cron-retry"
  | "admin"
  | "seed";

export type GenerationStatus =
  | "running"
  | "success"
  | "failed"
  | "skipped";

export interface GenerationRun {
  id: string;
  reportDate: string;
  lang: AnalysisLang;
  trigger: GenerationTrigger;
  status: GenerationStatus;
  startedAt: string;
  finishedAt?: string;
  durationMs?: number;
  dataQuality?: string;
  tokensIn?: number;
  tokensOut?: number;
  error?: string;
}

export interface ReportPushState {
  sentAt: string | null;
  error: string | null;
}

export interface ReportRow {
  id: string;
  report_date: string;
  lang: string;
  status: "generating" | "published" | "failed";
  slug: string;
  headline: string;
  verdict: AnalysisVerdict;
  confidence: number;
  summary: string;
  payload_json: string;
  is_fallback: number;
  data_quality: string;
  model: string | null;
  prompt_version: string | null;
  tokens_in: number | null;
  tokens_out: number | null;
  published_at: string | null;
  locked_until: string | null;
  last_error: string | null;
  push_sent_at: string | null;
  push_error: string | null;
  created_at: string;
  updated_at: string;
}

export interface GenerationRunRow {
  id: string;
  report_date: string;
  lang: string;
  trigger: string;
  status: string;
  started_at: string;
  finished_at: string | null;
  duration_ms: number | null;
  data_quality: string | null;
  tokens_in: number | null;
  tokens_out: number | null;
  error: string | null;
}

export interface Env {
  DB: D1Database;
  CACHE: KVNamespace;
  DEEPSEEK_API_KEY?: string;
  CRON_SECRET?: string;
  ENVIRONMENT?: string;
  SITE_URL?: string;
  REPORT_LANG?: string;
  GENERATION_MODEL?: string;
  ADVISOR_MODEL?: string;
  PROMPT_VERSION?: string;
  GOLD_FALLBACK_URL?: string;
  FCM_SERVICE_ACCOUNT_JSON?: string;
  FCM_PROJECT_ID?: string;
  FCM_TOPIC?: string;
  FCM_TOPIC_EN?: string;
}
