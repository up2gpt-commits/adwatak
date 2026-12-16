import { z } from "zod";

export const verdictSchema = z.enum(["BULLISH", "BEARISH", "NEUTRAL"]);

export const aiSectionSchema = z.object({
  summary: z.string().min(1),
  bullets: z.array(z.string().min(1)).min(1).max(8),
  score: z.number().min(0).max(100),
  sentimentScore: z.number().min(-100).max(100).optional(),
});

export const aiPayloadSchema = z.object({
  headline: z.string().min(5).max(240),
  verdict: verdictSchema,
  confidence: z.number().min(0).max(100),
  summary: z.string().min(10).max(2000),
  technical: aiSectionSchema,
  fundamental: aiSectionSchema,
  sentiment: aiSectionSchema,
  quantitative: aiSectionSchema,
  scenarios: z
    .array(
      z.object({
        label: z.string().min(2).max(120),
        probability: z.number().min(0).max(100),
        description: z.string().min(5).max(1000),
      })
    )
    .min(2)
    .max(5),
  actionPlan: z.array(z.string().min(3)).min(2).max(8),
  risks: z.array(z.string().min(3)).min(1).max(8),
});

export const levelSchema = z.object({
  label: z.string().min(1),
  value: z.number().positive(),
  kind: z.enum(["support", "resistance", "pivot"]),
});

export const sectionSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  bullets: z.array(z.string().min(1)).min(1),
  score: z.number().min(0).max(100),
  sentimentScore: z.number().min(-100).max(100).optional(),
});

export const snapshotSchema = z.object({
  candleDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  openUsdPerOz: z.number().nonnegative(),
  highUsdPerOz: z.number().nonnegative(),
  lowUsdPerOz: z.number().nonnegative(),
  closeUsdPerOz: z.number().nonnegative(),
  openEgp21: z.number().nonnegative(),
  highEgp21: z.number().nonnegative(),
  lowEgp21: z.number().nonnegative(),
  closeEgp21: z.number().nonnegative(),
  currentEgp21: z.number().nonnegative(),
  changePercent: z.number(),
  change1dPercent: z.number(),
  change7dPercent: z.number(),
  change30dPercent: z.number(),
  ounceUsd: z.number().nonnegative(),
  usdToEgp: z.number().positive(),
  bankUsdToEgp: z.number().positive().optional(),
  goldPremiumEgp: z.number().nonnegative().optional(),
  sma7Egp21: z.number().nonnegative(),
  sma20Egp21: z.number().nonnegative(),
  rsi14: z.number().min(0).max(100),
  volatilityPercent: z.number().nonnegative(),
  avgRangePercent: z.number().nonnegative(),
  range30HighEgp21: z.number().nonnegative(),
  range30LowEgp21: z.number().nonnegative(),
});

export const reportSchema = z.object({
  schemaVersion: z.literal(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  lang: z.enum(["ar", "en"]),
  headline: z.string().min(1),
  verdict: verdictSchema,
  confidence: z.number().min(0).max(100),
  summary: z.string().min(1),
  snapshot: snapshotSchema,
  levels: z.array(levelSchema),
  sections: z.object({
    technical: sectionSchema,
    fundamental: sectionSchema,
    sentiment: sectionSchema,
    quantitative: sectionSchema,
  }),
  scenarios: z.array(
    z.object({
      label: z.string(),
      probability: z.number().min(0).max(100),
      description: z.string(),
    })
  ),
  actionPlan: z.array(z.string()),
  risks: z.array(z.string()),
  news: z.array(
    z.object({
      title: z.string(),
      source: z.string(),
      url: z.string(),
      publishedAt: z.string(),
    })
  ),
  sources: z.array(z.string()),
  isFallback: z.boolean(),
  publishedAt: z.string(),
  url: z.string(),
  nextExpectedAt: z.string(),
});

export type AiPayloadParsed = z.infer<typeof aiPayloadSchema>;
