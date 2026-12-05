export type AnalysisLang = "ar" | "en";

export type AnalysisVerdict = "BULLISH" | "BEARISH" | "NEUTRAL";

export type AnalysisLevelKind = "support" | "resistance" | "pivot";

export interface AnalysisSnapshot {
  candleDate: string;
  currentEgp21: number;
  openEgp21: number;
  highEgp21: number;
  lowEgp21: number;
  closeEgp21: number;
  changePercent: number;
  ounceUsd: number;
  usdToEgp: number;
  /** Extended indicators returned by the Phase 2A analysis worker. */
  openUsdPerOz?: number;
  highUsdPerOz?: number;
  lowUsdPerOz?: number;
  closeUsdPerOz?: number;
  change1dPercent?: number;
  change7dPercent?: number;
  change30dPercent?: number;
  sma7Egp21?: number;
  sma20Egp21?: number;
  rsi14?: number;
  volatilityPercent?: number;
  avgRangePercent?: number;
  range30HighEgp21?: number;
  range30LowEgp21?: number;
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

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface AnalysisErrorResponse {
  error: {
    code:
      | "INVALID_LANG"
      | "INVALID_DATE"
      | "INVALID_PAGE"
      | "NOT_FOUND"
      | "INTERNAL_ERROR";
    message: string;
  };
}
