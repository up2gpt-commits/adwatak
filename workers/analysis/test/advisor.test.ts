import { describe, expect, it } from "vitest";
import { ADVISOR_DAILY_LIMIT } from "../src/config";
import {
  askGoldAdvisor,
  buildAdvisorPrompt,
  checkAdvisorRateLimit,
  fallbackAdvisorAnswer,
  parseAdvisorInput,
} from "../src/lib/advisor";
import type { Env } from "../src/types";

function fakeEnv(): Env {
  const store = new Map<string, string>();
  return {
    CACHE: {
      get: async (key: string) => store.get(key) ?? null,
      put: async (key: string, value: string) => {
        store.set(key, value);
      },
    },
  } as unknown as Env;
}

describe("advisor input", () => {
  it("accepts a normal Arabic question and prices", () => {
    const parsed = parseAdvisorInput({
      question: "  أشتري سبيكة ولا جنيه؟  ",
      lang: "ar",
      current21: 5750,
      ounce: 3800,
    });

    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.value.question).toBe("أشتري سبيكة ولا جنيه؟");
      expect(parsed.value.current21).toBe(5750);
      expect(parsed.value.ounce).toBe(3800);
    }
  });

  it("defaults to Arabic and rejects empty or oversized questions", () => {
    const empty = parseAdvisorInput({ question: "" });
    expect(empty.ok).toBe(false);

    const huge = parseAdvisorInput({ question: "x".repeat(501) });
    expect(huge.ok).toBe(false);

    const defaultValue = parseAdvisorInput({ question: "سؤال عن الذهب" });
    expect(defaultValue.ok).toBe(true);
    if (defaultValue.ok) expect(defaultValue.value.lang).toBe("ar");
  });
});

describe("advisor prompt and fallback", () => {
  it("includes the question, reference prices and disclaimer", () => {
    const prompt = buildAdvisorPrompt({
      question: "هل أشتري الآن؟",
      lang: "ar",
      current21: 5750,
      ounce: 3800,
    });

    expect(prompt).toContain("هل أشتري الآن؟");
    expect(prompt).toContain("5750.00");
    expect(prompt).toContain("3800.00");
    expect(prompt).toContain("ليست توصية استثمارية");
  });

  it("returns a safe fallback with the disclaimer", () => {
    const answer = fallbackAdvisorAnswer({
      question: "test",
      lang: "ar",
      current21: 0,
      ounce: 0,
    });

    expect(answer).toContain("ليست توصية استثمارية");
    expect(answer).toContain("السبائك");
  });

  it("uses the fallback when the server has no DeepSeek key", async () => {
    const result = await askGoldAdvisor(fakeEnv(), {
      question: "هل أشتري سبيكة؟",
      lang: "ar",
      current21: 5750,
      ounce: 3800,
    });

    expect(result.source).toBe("fallback");
    expect(result.answer).toContain("ليست توصية استثمارية");
  });
});

describe("advisor rate limit", () => {
  it("allows up to the daily limit then blocks", async () => {
    const env = fakeEnv();
    const now = new Date("2026-12-06T12:00:00Z");

    for (let index = 0; index < ADVISOR_DAILY_LIMIT; index += 1) {
      const result = await checkAdvisorRateLimit(env, "1.2.3.4", now);
      expect(result.allowed).toBe(true);
    }

    const blocked = await checkAdvisorRateLimit(env, "1.2.3.4", now);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });
});
