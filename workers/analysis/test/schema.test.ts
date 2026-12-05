import { describe, expect, it } from "vitest";
import { aiPayloadSchema } from "../src/schema";
import { normalizeScenarios } from "../src/lib/generator";

const validPayload = {
  headline: "الذهب يتماسك فوق الدعم",
  verdict: "BULLISH",
  confidence: 64,
  summary: "استعاد الذهب تماسكه مع تراجع الدولار وترقب بيانات الوظائف.",
  technical: {
    summary: "اتجاه صاعد قصير الأجل.",
    bullets: ["السعر فوق المتوسط.", "RSI محايد."],
    score: 58,
  },
  fundamental: {
    summary: "الدولار يتراجع.",
    bullets: ["الطلب المحلي مستقر."],
    score: 50,
  },
  sentiment: {
    summary: "معنويات إيجابية بحذر.",
    bullets: ["المستثمر يفضل الشراء التدريجي."],
    score: 52,
    sentimentScore: 18,
  },
  quantitative: {
    summary: "تقلب معتدل.",
    bullets: ["المدى اليومي طبيعي."],
    score: 55,
  },
  scenarios: [
    { label: "صعود", probability: 45, description: "اختراق المقاومة." },
    { label: "تذبذب", probability: 35, description: "حركة عرضية." },
    { label: "تصحيح", probability: 20, description: "كسر الدعم." },
  ],
  actionPlan: ["شراء تدريجي.", "مراقبة الدعم.", "إدارة المخاطر."],
  risks: ["بيانات أمريكية.", "تقلب الدولار."],
};

describe("AI payload schema", () => {
  it("accepts a complete payload", () => {
    expect(aiPayloadSchema.safeParse(validPayload).success).toBe(true);
  });

  it("rejects an out-of-range confidence", () => {
    expect(
      aiPayloadSchema.safeParse({ ...validPayload, confidence: 140 }).success
    ).toBe(false);
  });
});

describe("scenario normalization", () => {
  it("scales probabilities to exactly 100", () => {
    const scenarios = normalizeScenarios([
      { label: "أ", probability: 1, description: "أ" },
      { label: "ب", probability: 1, description: "ب" },
      { label: "ج", probability: 1, description: "ج" },
    ]);
    expect(scenarios.reduce((sum, item) => sum + item.probability, 0)).toBe(100);
  });

  it("fills equal probabilities when all are zero", () => {
    const scenarios = normalizeScenarios([
      { label: "أ", probability: 0, description: "أ" },
      { label: "ب", probability: 0, description: "ب" },
    ]);
    expect(scenarios.map((item) => item.probability)).toEqual([50, 50]);
  });
});
