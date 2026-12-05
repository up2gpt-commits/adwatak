import type { Env } from "./types";

export const REPORT_LANG = "ar" as const;

export const NY_TIME_ZONE = "America/New_York";

export const PRIMARY_HOUR_NY = 10;
export const PRIMARY_MINUTE_NY = 30;
export const RETRY_HOUR_NY = 11;
export const RETRY_MINUTE_NY = 30;

export const DEFAULT_SITE_URL = "https://adwatak.cloud";
export const DEFAULT_MODEL = "deepseek-v4-flash";
export const DEFAULT_PROMPT_VERSION = "phase2a-v1";
export const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";

export const DEFAULT_GOLD_FALLBACK_URL =
  "https://green-darkness-beba.nutnutnut223344.workers.dev";

export const SAR_PER_USD = 3.75;
export const GOLD_OUNCE_GRAMS = 31.1035;
export const KARAT_21_FACTOR = 21 / 24;

export const FETCH_TIMEOUT_MS = 15_000;
export const DEEPSEEK_TIMEOUT_MS = 90_000;
export const MARKET_CACHE_TTL_SECONDS = 60 * 60 * 24 * 3;
export const LOCK_MINUTES = 15;
export const MAX_AI_ATTEMPTS = 2;
export const DEEPSEEK_MAX_TOKENS = 6000;
export const DEEPSEEK_TEMPERATURE = 0.3;

export const ARCHIVE_PAGE_SIZE = 8;
export const ARCHIVE_MAX_LIMIT = 50;

export const REPORT_CACHE_CONTROL =
  "public, max-age=60, s-maxage=300, stale-while-revalidate=600";
export const ARCHIVE_CACHE_CONTROL =
  "public, max-age=120, s-maxage=300, stale-while-revalidate=600";

export const KV_KEYS = {
  latest: (lang: string) => `analysis:latest:${lang}`,
  report: (date: string, lang: string) => `analysis:date:${date}:${lang}`,
  marketGold: "market:gold:latest",
  marketFx: "market:fx:latest",
  marketNews: (lang: string) => `market:news:${lang}:latest`,
} as const;

export function siteUrl(env: Env): string {
  return (env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
}

export function modelName(env: Env): string {
  return env.GENERATION_MODEL || DEFAULT_MODEL;
}

export function promptVersion(env: Env): string {
  return env.PROMPT_VERSION || DEFAULT_PROMPT_VERSION;
}

export function goldFallbackUrl(env: Env): string {
  return (env.GOLD_FALLBACK_URL || DEFAULT_GOLD_FALLBACK_URL).replace(/\/+$/, "");
}
