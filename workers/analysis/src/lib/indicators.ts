import {
  EGYPT_GOLD_FX_PREMIUM,
  GOLD_OUNCE_GRAMS,
  KARAT_21_FACTOR,
} from "../config";
import type {
  AnalysisLevel,
  AnalysisSnapshot,
  MarketBundle,
  MarketCandle,
} from "../types";

function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  const result = Math.round(value * factor) / factor;
  return Object.is(result, -0) ? 0 : result;
}

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function rsi14(closes: number[]): number {
  if (closes.length < 15) return 50;
  let gain = 0;
  let loss = 0;
  for (let index = 1; index <= 14; index += 1) {
    const change = closes[index] - closes[index - 1];
    if (change > 0) gain += change;
    else loss -= change;
  }
  let averageGain = gain / 14;
  let averageLoss = loss / 14;
  for (let index = 15; index < closes.length; index += 1) {
    const change = closes[index] - closes[index - 1];
    averageGain = (averageGain * 13 + (change > 0 ? change : 0)) / 14;
    averageLoss = (averageLoss * 13 + (change < 0 ? -change : 0)) / 14;
  }
  if (averageLoss === 0) return 100;
  const rs = averageGain / averageLoss;
  return 100 - 100 / (1 + rs);
}

export function volatilityPercent(closes: number[]): number {
  if (closes.length < 3) return 0;
  const returns = closes.slice(1).map((close, index) => {
    const previous = closes[index];
    return previous > 0 ? (close - previous) / previous : 0;
  });
  const mean = average(returns);
  const variance = average(returns.map((value) => (value - mean) ** 2));
  return Math.sqrt(variance) * 100;
}

function percentChange(closes: number[], days: number): number {
  if (closes.length <= days) return 0;
  const old = closes[closes.length - 1 - days];
  const current = closes[closes.length - 1];
  return old > 0 ? ((current - old) / old) * 100 : 0;
}

function averageRangePercent(candles: MarketCandle[]): number {
  return average(
    candles
      .slice(-14)
      .filter((candle) => candle.close > 0)
      .map((candle) => ((candle.high - candle.low) / candle.close) * 100)
  );
}

export function buildSnapshot(
  bundle: MarketBundle,
  reportDate: string,
  currentGoldUsd: number,
  currentFxRate: number
): AnalysisSnapshot {
  const completed = bundle.gold.candles.filter(
    (candle) => candle.date < reportDate
  );
  const candles = (completed.length > 0 ? completed : bundle.gold.candles)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));

  const last = candles.at(-1);
  if (!last) throw new Error("No gold candles available for the snapshot");

  const previous = candles.length > 1 ? candles[candles.length - 2] : undefined;
  const closes = candles.map((candle) => candle.close);

  const bankFxRate =
    currentFxRate > 0
      ? currentFxRate
      : bundle.fx.candles.at(-1)?.close || 0;
  if (!(bankFxRate > 0)) {
    throw new Error("No USD/EGP rate available for the snapshot");
  }

  // Egyptian gold is priced on the local "gold dollar": the bank USD/EGP rate
  // plus the local market premium. Using the bank rate alone understates every
  // EGP price and level in the report by ~4% (the premium / bank rate).
  const fxRate = bankFxRate + EGYPT_GOLD_FX_PREMIUM;

  const spot =
    currentGoldUsd > 0 ? currentGoldUsd : last.close;
  const factor = (fxRate / GOLD_OUNCE_GRAMS) * KARAT_21_FACTOR;
  const convert = (usdPerOunce: number) => usdPerOunce * factor;

  const closeEgp = convert(last.close);
  const currentEgp = convert(spot);
  const changePercent =
    closeEgp > 0 ? ((currentEgp - closeEgp) / closeEgp) * 100 : 0;

  const last30 = candles.slice(-30);
  const rangeHigh = convert(
    Math.max(...last30.map((candle) => candle.high), last.high)
  );
  const rangeLow = convert(
    Math.min(...last30.map((candle) => candle.low), last.low)
  );

  return {
    candleDate: last.date,
    openUsdPerOz: round(last.open, 2),
    highUsdPerOz: round(last.high, 2),
    lowUsdPerOz: round(last.low, 2),
    closeUsdPerOz: round(last.close, 2),
    openEgp21: round(convert(last.open), 2),
    highEgp21: round(convert(last.high), 2),
    lowEgp21: round(convert(last.low), 2),
    closeEgp21: round(closeEgp, 2),
    currentEgp21: round(currentEgp, 2),
    changePercent: round(changePercent, 2),
    change1dPercent:
      previous && previous.close > 0
        ? round(((last.close - previous.close) / previous.close) * 100, 2)
        : 0,
    change7dPercent: round(percentChange(closes, 7), 2),
    change30dPercent: round(percentChange(closes, 30), 2),
    ounceUsd: round(spot, 2),
    usdToEgp: round(fxRate, 4),
    bankUsdToEgp: round(bankFxRate, 4),
    goldPremiumEgp: round(EGYPT_GOLD_FX_PREMIUM, 2),
    sma7Egp21: round(convert(average(closes.slice(-7))), 2),
    sma20Egp21: round(convert(average(closes.slice(-20))), 2),
    rsi14: round(rsi14(closes), 2),
    volatilityPercent: round(volatilityPercent(closes.slice(-21)), 2),
    avgRangePercent: round(averageRangePercent(candles), 2),
    range30HighEgp21: round(rangeHigh, 2),
    range30LowEgp21: round(rangeLow, 2),
  };
}

export function buildLevels(snapshot: AnalysisSnapshot): AnalysisLevel[] {
  const high = snapshot.highEgp21;
  const low = snapshot.lowEgp21;
  const close = snapshot.closeEgp21;
  if (high <= 0 || low <= 0 || close <= 0) return [];

  const pivot = (high + low + close) / 3;
  const r2 = Math.max(pivot + (high - low), pivot);
  const r1 = Math.max(2 * pivot - low, pivot);
  const s1 = Math.min(2 * pivot - high, pivot);
  const s2 = Math.min(pivot - (high - low), s1);

  return [
    { label: "مقاومة 2", value: round(r2, 2), kind: "resistance" },
    { label: "مقاومة 1", value: round(r1, 2), kind: "resistance" },
    { label: "نقطة الارتكاز", value: round(pivot, 2), kind: "pivot" },
    { label: "دعم 1", value: round(s1, 2), kind: "support" },
    { label: "دعم 2", value: round(s2, 2), kind: "support" },
  ];
}
