import { describe, expect, it } from "vitest";
import {
  addDaysToDateKey,
  getNyParts,
  isPrimaryWindow,
  isRetryWindow,
  isValidDateKey,
  nyDateKey,
  zonedTimeToUtc,
} from "../src/lib/time";

describe("New York time handling", () => {
  it("uses EDT in July", () => {
    expect(zonedTimeToUtc("2026-07-15", 10, 30).toISOString()).toBe(
      "2026-07-15T14:30:00.000Z"
    );
  });

  it("uses EST in December", () => {
    expect(zonedTimeToUtc("2026-12-04", 10, 30).toISOString()).toBe(
      "2026-12-04T15:30:00.000Z"
    );
  });

  it("reads 10:30 New York correctly", () => {
    const parts = getNyParts(new Date("2026-12-04T15:30:00Z"));
    expect(parts.hour).toBe(10);
    expect(parts.minute).toBe(30);
    expect(nyDateKey(new Date("2026-12-04T15:30:00Z"))).toBe("2026-12-04");
  });

  it("handles the DST transition weeks", () => {
    expect(zonedTimeToUtc("2026-03-06", 10, 30).toISOString()).toBe(
      "2026-03-06T15:30:00.000Z"
    );
    expect(zonedTimeToUtc("2026-03-09", 10, 30).toISOString()).toBe(
      "2026-03-09T14:30:00.000Z"
    );
    expect(zonedTimeToUtc("2026-10-30", 10, 30).toISOString()).toBe(
      "2026-10-30T14:30:00.000Z"
    );
    expect(zonedTimeToUtc("2026-11-02", 10, 30).toISOString()).toBe(
      "2026-11-02T15:30:00.000Z"
    );
  });

  it("adds days across month boundaries", () => {
    expect(addDaysToDateKey("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDaysToDateKey("2026-02-28", 1)).toBe("2026-03-01");
  });

  it("validates date keys", () => {
    expect(isValidDateKey("2026-12-04")).toBe(true);
    expect(isValidDateKey("2026-13-04")).toBe(false);
    expect(isValidDateKey("04-12-2026")).toBe(false);
  });

  it("accepts a delayed cron run inside the 15-minute window", () => {
    expect(isPrimaryWindow(new Date("2026-12-04T15:30:00Z"))).toBe(true);
    expect(isPrimaryWindow(new Date("2026-12-04T15:40:00Z"))).toBe(true);
    expect(isPrimaryWindow(new Date("2026-12-04T15:46:00Z"))).toBe(false);
    expect(isRetryWindow(new Date("2026-12-04T16:35:00Z"))).toBe(true);
  });
});
