import { XMLParser } from "fast-xml-parser";
import {
  FETCH_TIMEOUT_MS,
  GOLD_OUNCE_GRAMS,
  KV_KEYS,
  MARKET_CACHE_TTL_SECONDS,
  SAR_PER_USD,
  goldFallbackUrl,
} from "../config";
import type {
  AnalysisLang,
  Env,
  MarketBundle,
  MarketCandle,
  MarketNewsItem,
  SourcedNews,
  SourcedSeries,
} from "../types";
import { nyDateKey } from "./time";

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const YAHOO_HOSTS = [
  "https://query1.finance.yahoo.com",
  "https://query2.finance.yahoo.com",
];

const NEWS_URL =
  "https://news.google.com/rss/search?q=%D8%A7%D9%84%D8%B0%D9%87%D8%A8&hl=ar&gl=EG&ceid=EG:ar";

const NEWS_URL_EN =
  "https://news.google.com/rss/search?q=gold+price+OR+XAU%2FUSD&hl=en-US&gl=US&ceid=US:en";

/**
 * Google News aggressively rate-limits Cloudflare egress IPs (observed 503).
 * These Arabic financial feeds are tested from inside Cloudflare and return
 * valid RSS, so they act as ordered fallbacks when Google is unavailable.
 */
export const NEWS_FALLBACK_FEEDS = [
  {
    name: "سكاي نيوز عربية — اقتصاد",
    url: "https://www.snabusiness.com/rss/iqtisad/rss.xml",
  },
  {
    name: "أرقام — نبض السوق",
    url: "https://www.argaam.com/ar/rss/ho-market-pulse?sectionid=70",
  },
] as const;

/**
 * English fallbacks. Investing.com and Kitco are gold-specific; CNBC,
 * MarketWatch and WSJ cover the macro backdrop. Kitco has no stable public
 * RSS endpoint, so its headlines come through the Google News site query.
 */
export const EN_NEWS_FALLBACK_FEEDS = [
  {
    name: "Investing.com — Commodities",
    url: "https://www.investing.com/rss/news_11.rss",
  },
  {
    name: "Kitco News",
    url: "https://news.google.com/rss/search?q=site%3Akitco.com+gold&hl=en-US&gl=US&ceid=US:en",
  },
  {
    name: "CNBC — Markets",
    url: "https://www.cnbc.com/id/20910258/device/rss/rss.html",
  },
  {
    name: "MarketWatch — Market Pulse",
    url: "https://feeds.content.dowjones.io/public/rss/mw_marketpulse",
  },
  {
    name: "WSJ — Markets",
    url: "https://feeds.a.dj.com/rss/RSSMarketsMain.xml",
  },
] as const;

interface YahooChart {
  candles: MarketCandle[];
  current: number;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = FETCH_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const headers = new Headers(init.headers);
  if (!headers.has("user-agent")) headers.set("user-agent", USER_AGENT);
  if (!headers.has("accept")) {
    headers.set(
      "accept",
      "application/json,text/xml,application/xml,text/html;q=0.9,*/*;q=0.8"
    );
  }
  if (!headers.has("accept-language")) {
    headers.set("accept-language", "ar,en-US;q=0.8,en;q=0.7");
  }
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
      headers,
    });
  } finally {
    clearTimeout(timer);
  }
}

export function parseYahooChart(body: string): YahooChart {
  const parsed = JSON.parse(body) as {
    chart?: {
      result?: Array<{
        timestamp?: number[];
        meta?: { regularMarketPrice?: number };
        indicators?: {
          quote?: Array<{
            open?: Array<number | null>;
            high?: Array<number | null>;
            low?: Array<number | null>;
            close?: Array<number | null>;
          }>;
        };
      }>;
    };
  };

  const result = parsed.chart?.result?.[0];
  const timestamps = result?.timestamp;
  const quote = result?.indicators?.quote?.[0];
  if (!result || !timestamps || !quote) {
    throw new Error("Yahoo chart response is missing result data");
  }

  const candles: MarketCandle[] = [];
  for (let index = 0; index < timestamps.length; index += 1) {
    const close = quote.close?.[index];
    if (typeof close !== "number" || !Number.isFinite(close) || close <= 0) {
      continue;
    }
    const open = finiteOr(quote.open?.[index], close);
    const high = Math.max(finiteOr(quote.high?.[index], close), open, close);
    const low = Math.min(finiteOr(quote.low?.[index], close), open, close);
    const timestamp = timestamps[index];
    if (!timestamp) continue;
    candles.push({
      date: new Date(timestamp * 1000).toISOString().slice(0, 10),
      open,
      high,
      low,
      close,
    });
  }

  const deduped = [...new Map(candles.map((candle) => [candle.date, candle])).values()]
    .sort((a, b) => a.date.localeCompare(b.date));

  if (deduped.length < 5) {
    throw new Error(`Yahoo chart returned only ${deduped.length} candles`);
  }

  const current =
    typeof result.meta?.regularMarketPrice === "number" &&
    result.meta.regularMarketPrice > 0
      ? result.meta.regularMarketPrice
      : deduped.at(-1)?.close || 0;

  return { candles: deduped, current };
}

async function fetchYahooChart(symbol: string): Promise<YahooChart> {
  let lastError: unknown;
  for (const host of YAHOO_HOSTS) {
    try {
      const url = `${host}/v8/finance/chart/${encodeURIComponent(
        symbol
      )}?range=3mo&interval=1d`;
      const response = await fetchWithTimeout(url);
      if (!response.ok) {
        throw new Error(`Yahoo ${symbol} returned ${response.status}`);
      }
      return parseYahooChart(await response.text());
    } catch (error) {
      lastError = error;
      console.warn("Yahoo chart attempt failed", symbol, host, String(error));
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error(`Yahoo chart failed for ${symbol}`);
}

function finiteOr(value: number | null | undefined, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

async function readCache<T>(env: Env, key: string): Promise<T | null> {
  try {
    return (await env.CACHE.get(key, "json")) as T | null;
  } catch (error) {
    console.warn("KV read failed", key, String(error));
    return null;
  }
}

async function writeCache(env: Env, key: string, value: unknown): Promise<void> {
  try {
    await env.CACHE.put(key, JSON.stringify(value), {
      expirationTtl: MARKET_CACHE_TTL_SECONDS,
    });
  } catch (error) {
    console.warn("KV write failed", key, String(error));
  }
}

async function fetchGoldFallbackWorker(
  env: Env
): Promise<{ series: SourcedSeries; current: number }> {
  const base = goldFallbackUrl(env);
  const historyResponse = await fetchWithTimeout(`${base}/history`);
  if (!historyResponse.ok) {
    throw new Error(`Gold fallback history returned ${historyResponse.status}`);
  }
  const history = (await historyResponse.json()) as Array<{
    date?: string;
    price?: number;
  }>;

  const candles = history
    .filter(
      (row): row is { date: string; price: number } =>
        typeof row.date === "string" &&
        typeof row.price === "number" &&
        row.price > 0
    )
    .map((row) => {
      // The adwatak gold worker history is SAR per gram of 24K gold.
      const usdPerOunce = (row.price / SAR_PER_USD) * GOLD_OUNCE_GRAMS;
      return {
        date: row.date,
        open: usdPerOunce,
        high: usdPerOunce * 1.003,
        low: usdPerOunce * 0.997,
        close: usdPerOunce,
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  if (candles.length < 5) {
    throw new Error("Gold fallback history has too few candles");
  }

  let current = candles.at(-1)?.close || 0;
  try {
    const currentResponse = await fetchWithTimeout(`${base}/`);
    if (currentResponse.ok) {
      const payload = (await currentResponse.json()) as { price?: number };
      if (typeof payload.price === "number" && payload.price > 0) {
        current = payload.price;
      }
    }
  } catch (error) {
    console.warn("Gold fallback current price failed", String(error));
  }

  return {
    series: {
      candles,
      current,
      source: "Adwatak gold worker",
      degraded: true,
      fetchedAt: new Date().toISOString(),
    },
    current,
  };
}

async function fetchGoldSpotCurrent(env: Env): Promise<number | null> {
  try {
    const response = await fetchWithTimeout(`${goldFallbackUrl(env)}/`);
    if (!response.ok) {
      throw new Error(`Gold spot worker returned ${response.status}`);
    }
    const payload = (await response.json()) as { price?: number };
    return typeof payload.price === "number" && payload.price > 0
      ? payload.price
      : null;
  } catch (error) {
    console.warn("Gold spot current failed; using Yahoo current", String(error));
    return null;
  }
}

async function loadGold(env: Env): Promise<SourcedSeries> {
  try {
    const yahoo = await fetchYahooChart("GC=F");
    // Use the same live spot price as the site's gold pages while keeping
    // Yahoo's candles for the technical history. GC=F futures can trade a
    // few dollars away from spot, which previously left the analysis EGP
    // price a little above the gold pages.
    const spot = await fetchGoldSpotCurrent(env);
    const series: SourcedSeries = {
      candles: yahoo.candles,
      current: spot ?? yahoo.current,
      source: spot
        ? "Yahoo Finance GC=F + Adwatak gold worker spot"
        : "Yahoo Finance GC=F",
      degraded: false,
      fetchedAt: new Date().toISOString(),
    };
    await writeCache(env, KV_KEYS.marketGold, series);
    return series;
  } catch (error) {
    console.warn("Gold primary failed; trying fallbacks", String(error));
  }

  try {
    const fallback = await fetchGoldFallbackWorker(env);
    await writeCache(env, KV_KEYS.marketGold, fallback.series);
    return fallback.series;
  } catch (error) {
    console.warn("Gold worker fallback failed", String(error));
  }

  const cached = await readCache<SourcedSeries>(env, KV_KEYS.marketGold);
  if (cached?.candles?.length) {
    return {
      ...cached,
      source: `${cached.source} (cache)`,
      degraded: true,
    };
  }

  throw new Error("All gold data sources failed");
}

async function fetchFxFallback(): Promise<{ rate: number; source: string }> {
  const errors: unknown[] = [];

  try {
    const response = await fetchWithTimeout(
      "https://open.er-api.com/v6/latest/USD"
    );
    if (response.ok) {
      const payload = (await response.json()) as {
        rates?: { EGP?: number };
      };
      if (typeof payload.rates?.EGP === "number" && payload.rates.EGP > 0) {
        return { rate: payload.rates.EGP, source: "open.er-api.com" };
      }
    }
    errors.push(new Error(`open.er-api returned ${response.status}`));
  } catch (error) {
    errors.push(error);
  }

  try {
    const response = await fetchWithTimeout(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json"
    );
    if (response.ok) {
      const payload = (await response.json()) as { usd?: { egp?: number } };
      if (typeof payload.usd?.egp === "number" && payload.usd.egp > 0) {
        return { rate: payload.usd.egp, source: "currency-api" };
      }
    }
    errors.push(new Error(`currency-api returned ${response.status}`));
  } catch (error) {
    errors.push(error);
  }

  throw errors[0] instanceof Error
    ? errors[0]
    : new Error("All FX fallbacks failed");
}

async function loadFx(env: Env): Promise<SourcedSeries> {
  // Prefer the same reference FX source as the site's gold pages
  // (open.er-api.com, currency-api fallback) so the analysis EGP prices and
  // the live gold pages use the same bank USD/EGP rate.
  try {
    const reference = await fetchFxFallback();
    const today = nyDateKey(new Date());
    const series: SourcedSeries = {
      candles: [
        {
          date: today,
          open: reference.rate,
          high: reference.rate,
          low: reference.rate,
          close: reference.rate,
        },
      ],
      current: reference.rate,
      source: reference.source,
      degraded: false,
      fetchedAt: new Date().toISOString(),
    };
    await writeCache(env, KV_KEYS.marketFx, series);
    return series;
  } catch (error) {
    console.warn("FX reference source failed; trying Yahoo Finance", String(error));
  }

  try {
    const yahoo = await fetchYahooChart("EGP=X");
    const series: SourcedSeries = {
      candles: yahoo.candles,
      current: yahoo.current,
      source: "Yahoo Finance EGP=X",
      degraded: true,
      fetchedAt: new Date().toISOString(),
    };
    await writeCache(env, KV_KEYS.marketFx, series);
    return series;
  } catch (error) {
    console.warn("FX Yahoo fallback failed", String(error));
  }

  const cached = await readCache<SourcedSeries>(env, KV_KEYS.marketFx);
  if (cached?.candles?.length) {
    return {
      ...cached,
      source: `${cached.source} (cache)`,
      degraded: true,
    };
  }

  throw new Error("All FX data sources failed");
}

function textValue(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  if (Array.isArray(value)) return textValue(value[0]);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record["#text"] === "string") return record["#text"].trim();
    if (typeof record.__text === "string") return record.__text.trim();
  }
  return "";
}

export function parseRssNews(
  xml: string,
  defaultSource = "Google News"
): MarketNewsItem[] {
  const parser = new XMLParser({
    ignoreAttributes: false,
    trimValues: true,
    parseTagValue: false,
    processEntities: true,
  });
  const parsed = parser.parse(xml) as {
    rss?: { channel?: { item?: unknown } };
  };
  const raw = parsed.rss?.channel?.item;
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
  const items: MarketNewsItem[] = [];

  for (const entry of list) {
    const record = entry as Record<string, unknown>;
    const title = textValue(record.title);
    if (!title) continue;
    const source = textValue(record.source) || defaultSource;
    const link = textValue(record.link);
    const pubDate = textValue(record.pubDate);
    const published = pubDate ? new Date(pubDate) : null;
    const suffix = ` - ${source}`;
    const cleanTitle = title.endsWith(suffix)
      ? title.slice(0, -suffix.length).trim()
      : title;
    items.push({
      title: cleanTitle,
      source,
      url: link,
      publishedAt:
        published && !Number.isNaN(published.getTime())
          ? published.toISOString()
          : pubDate,
    });
  }

  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function parseGoogleNews(xml: string): MarketNewsItem[] {
  return parseRssNews(xml, "Google News").slice(0, 8);
}

const STRONG_NEWS_KEYWORDS = [
  "ذهب",
  "فضة",
  "معادن",
  "نفط",
  "فيدرالي",
  "تضخم",
  "فائدة",
  "دولار",
  "عوائد",
  "البنك المركزي",
  "سلع",
];

const WEAK_NEWS_KEYWORDS = ["اقتصاد", "أسواق", "بورصة", "استثمار", "بنك", "مالية"];

const STRONG_NEWS_KEYWORDS_EN = [
  "gold",
  "silver",
  "xau",
  "bullion",
  "metals",
  "fed",
  "federal reserve",
  "inflation",
  "interest rate",
  "rates",
  "dollar",
  "yield",
  "central bank",
  "commodities",
  "oil",
];

const WEAK_NEWS_KEYWORDS_EN = [
  "market",
  "economy",
  "stocks",
  "investing",
  "bank",
  "finance",
  "business",
];

function rankByRelevance(
  items: MarketNewsItem[],
  lang: AnalysisLang = "ar"
): MarketNewsItem[] {
  const isEn = lang === "en";
  return items
    .map((item, index) => {
      const haystack = isEn ? item.title.toLowerCase() : item.title;
      const strong = (isEn ? STRONG_NEWS_KEYWORDS_EN : STRONG_NEWS_KEYWORDS).filter(
        (word) => haystack.includes(word)
      ).length;
      const weak = (isEn ? WEAK_NEWS_KEYWORDS_EN : WEAK_NEWS_KEYWORDS).filter(
        (word) => haystack.includes(word)
      ).length;
      return { item, index, score: strong * 2 + weak };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
}

async function fetchNewsFeed(
  url: string,
  defaultSource: string,
  rank = false,
  lang: AnalysisLang = "ar"
): Promise<MarketNewsItem[] | null> {
  try {
    const response = await fetchWithTimeout(url, {
      headers: { accept: "application/rss+xml,application/xml,text/xml" },
    });
    if (!response.ok) {
      console.warn(`${defaultSource} returned ${response.status}`);
      return null;
    }
    const parsed = parseRssNews(await response.text(), defaultSource);
    const items = (rank ? rankByRelevance(parsed, lang) : parsed).slice(0, 8);
    if (items.length === 0) {
      console.warn(`${defaultSource} returned no items`);
      return null;
    }
    return items;
  } catch (error) {
    console.warn(`${defaultSource} failed`, String(error));
    return null;
  }
}

function dedupeNews(items: MarketNewsItem[]): MarketNewsItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function loadNews(
  env: Env,
  lang: AnalysisLang = "ar"
): Promise<SourcedNews> {
  const isEn = lang === "en";
  const primaryUrl = isEn ? NEWS_URL_EN : NEWS_URL;
  const fallbackFeeds = isEn ? EN_NEWS_FALLBACK_FEEDS : NEWS_FALLBACK_FEEDS;
  const cacheKey = KV_KEYS.marketNews(lang);

  const primary = await fetchNewsFeed(primaryUrl, "Google News", false, lang);
  if (primary) {
    const news: SourcedNews = {
      items: primary,
      source: "Google News RSS",
      degraded: false,
      fetchedAt: new Date().toISOString(),
    };
    await writeCache(env, cacheKey, news);
    return news;
  }

  const fallbackResults = await Promise.all(
    fallbackFeeds.map(async (feed) => ({
      feed,
      items: await fetchNewsFeed(feed.url, feed.name, true, lang),
    }))
  );

  if (isEn) {
    // English: merge the named wires so the card carries CNBC, MarketWatch,
    // Kitco/Investing and WSJ items instead of depending on a single feed.
    const used = fallbackResults.filter(
      (result) => result.items && result.items.length > 0
    );
    const ranked = rankByRelevance(
      dedupeNews(used.flatMap((result) => result.items ?? [])),
      "en"
    ).slice(0, 8);
    if (ranked.length > 0) {
      const news: SourcedNews = {
        items: ranked,
        source: used.map((result) => result.feed.name).join(" · "),
        degraded: true,
        fetchedAt: new Date().toISOString(),
      };
      await writeCache(env, cacheKey, news);
      return news;
    }
  } else {
    const fallback = fallbackResults.find(
      (result) => result.items && result.items.length > 0
    );
    if (fallback?.items) {
      const news: SourcedNews = {
        items: fallback.items,
        source: fallback.feed.name,
        degraded: true,
        fetchedAt: new Date().toISOString(),
      };
      await writeCache(env, cacheKey, news);
      return news;
    }
  }

  const cached = await readCache<SourcedNews>(env, cacheKey);
  if (cached?.items?.length) {
    return {
      ...cached,
      source: `${cached.source} (cache)`,
      degraded: true,
    };
  }

  return {
    items: [],
    source: "unavailable",
    degraded: true,
    fetchedAt: new Date().toISOString(),
  };
}

export async function loadMarketBundle(
  env: Env,
  lang: AnalysisLang = "ar"
): Promise<MarketBundle> {
  const [gold, fx, news] = await Promise.all([
    loadGold(env),
    loadFx(env),
    loadNews(env, lang),
  ]);

  return {
    gold,
    fx,
    news,
    dataQuality:
      gold.degraded || fx.degraded || news.degraded ? "degraded" : "ok",
  };
}
