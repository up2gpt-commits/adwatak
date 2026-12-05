import { describe, expect, it } from "vitest";
import { buildLevels, rsi14 } from "../src/lib/indicators";
import type { AnalysisSnapshot } from "../src/types";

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
});
