import { describe, expect, it } from "vitest";
import {
  etagForReport,
  readLang,
  readLimit,
  readPage,
} from "../src/http";
import type { AnalysisReport } from "../src/types";

const report = {
  date: "2026-12-04",
  lang: "ar",
  publishedAt: "2026-12-04T15:31:00Z",
  isFallback: false,
} as AnalysisReport;

describe("HTTP helpers", () => {
  it("builds a stable ETag", () => {
    expect(etagForReport(report)).toBe(
      '"2026-12-04-ar-2026-12-04T15:31:00Z-ai"'
    );
  });

  it("reads supported languages", () => {
    expect(readLang(new URL("https://x.test/api?lang=ar"))).toBe("ar");
    expect(readLang(new URL("https://x.test/api"))).toBe("ar");
    expect(readLang(new URL("https://x.test/api?lang=fr"))).toBe(null);
  });

  it("clamps invalid pagination inputs", () => {
    expect(readPage(new URL("https://x.test/api?page=0"))).toBe(1);
    expect(readPage(new URL("https://x.test/api?page=3"))).toBe(3);
    expect(readLimit(new URL("https://x.test/api?limit=100"))).toBe(100);
  });
});
