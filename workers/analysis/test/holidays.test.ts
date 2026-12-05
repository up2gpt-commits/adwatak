import { describe, expect, it } from "vitest";
import {
  isComexTradingDay,
  isNyseTradingDay,
  nextExpectedAt,
} from "../src/lib/holidays";

describe("market calendar", () => {
  it("treats a normal Friday as a trading day", () => {
    expect(isComexTradingDay("2026-12-04")).toBe(true);
    expect(isNyseTradingDay("2026-12-04")).toBe(true);
  });

  it("closes on weekends", () => {
    expect(isComexTradingDay("2026-12-05")).toBe(false);
    expect(isComexTradingDay("2026-12-06")).toBe(false);
  });

  it("closes on 2026 NYSE/COMEX holidays", () => {
    expect(isComexTradingDay("2026-01-01")).toBe(false);
    expect(isComexTradingDay("2026-04-03")).toBe(false);
    expect(isComexTradingDay("2026-07-03")).toBe(false);
    expect(isComexTradingDay("2026-11-26")).toBe(false);
    expect(isComexTradingDay("2026-12-25")).toBe(false);
  });

  it("closes on 2027 observed holidays", () => {
    expect(isComexTradingDay("2027-06-18")).toBe(false);
    expect(isComexTradingDay("2027-07-05")).toBe(false);
    expect(isComexTradingDay("2027-12-24")).toBe(false);
    expect(isComexTradingDay("2027-12-31")).toBe(false);
  });

  it("computes the next expected report across the weekend", () => {
    expect(nextExpectedAt("2026-12-04")).toBe(
      "2026-12-07T15:30:00.000Z"
    );
  });

  it("computes the next expected report in summer time", () => {
    expect(nextExpectedAt("2026-07-15")).toBe(
      "2026-07-16T14:30:00.000Z"
    );
  });

  it("skips a holiday when computing the next report", () => {
    expect(nextExpectedAt("2026-12-24")).toBe(
      "2026-12-28T15:30:00.000Z"
    );
  });
});
