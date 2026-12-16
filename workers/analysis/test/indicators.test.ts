import { describe, expect, it } from "vitest";
import { EGYPT_GOLD_FX_PREMIUM } from "../src/config";
import { buildLevels, buildSnapshot, rsi14 } from "../src/lib/indicators";
import type { AnalysisSnapshot, MarketBundle } from "../src/types";

describe("indicators", () => {
  it("returns RSI 100 for a strictly rising series", () => {
    const closes = Array.from({ length: 30 }, (_, index) => 100 + index);
    expect(rsi14(closes)).toBe(100);
  });

  it("returns RSI 0 for a strictly falling series", () => {
    const closes = Array.from({ length: 30 }, (_, index) => 200 - index);
    expect(rsi14(closes)).toBe(0);
  });

  it("builds the five classic pivot levels", () => {
    const snapshot = {
      highEgp21: 100,
      lowEgp21: 80,
      closeEgp21: 90,
    } as AnalysisSnapshot;

    const levels = buildLevels(snapshot);
    expect(levels.map((level) => level.kind)).toEqual([
      "resistance",
      "resistance",
      "pivot",
      "support",
      "support",
    ]);
    expect(levels.map((level) => level.value)).toEqual([110, 100, 90, 80, 70]);
  });

  it("prices the Egyptian snapshot on the gold dollar (bank FX + local premium)", () => {
    const bundle = {
      gold: {
        candles: [
          { date: "2026-12-15", open: 1980, high: 2010, low: 1970, close: 1990 },
          { date: "2026-12-16", open: 1990, high: 2020, low: 1985, close: 2000 },
        ],
        current: 2000,
        source: "test",
        degraded: false,
        fetchedAt: "2026-12-16T15:30:00.000Z",
      },
      fx: {
        candles: [
          { date: "2026-12-16", open: 50, high: 50, low: 50, close: 50 },
        ],
        current: 50,
        source: "test",
        degraded: false,
        fetchedAt: "2026-12-16T15:30:00.000Z",
      },
      news: {
        items: [],
        source: "test",
        degraded: false,
        fetchedAt: "2026-12-16T15:30:00.000Z",
      },
      dataQuality: "ok",
    } as MarketBundle;

    const snapshot = buildSnapshot(bundle, "2026-12-17", 2000, 50);

    expect(snapshot.bankUsdToEgp).toBe(50);
    expect(snapshot.goldPremiumEgp).toBe(EGYPT_GOLD_FX_PREMIUM);
    expect(snapshot.usdToEgp).toBe(50 + EGYPT_GOLD_FX_PREMIUM);

    const expectedEgp21 =
      2000 * ((50 + EGYPT_GOLD_FX_PREMIUM) / 31.1035) * (21 / 24);
    expect(snapshot.currentEgp21).toBeCloseTo(expectedEgp21, 1);
    expect(snapshot.currentEgp21).toBeGreaterThan(
      2000 * (50 / 31.1035) * (21 / 24)
    );
  });
});
