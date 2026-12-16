import type {
  AnalysisLevel,
  AnalysisNewsItem,
  AnalysisSnapshot,
} from "../types";

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const percentFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function n(value: number): string {
  return numberFormat.format(value);
}

function p(value: number): string {
  return `${value > 0 ? "+" : ""}${percentFormat.format(value)}%`;
}

function displayDate(dateKey: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Cairo",
  }).format(new Date(`${dateKey}T12:00:00Z`));
}

export function buildAnalysisPrompt(
  reportDate: string,
  snapshot: AnalysisSnapshot,
  levels: AnalysisLevel[],
  news: AnalysisNewsItem[]
): string {
  const levelsText =
    levels.length > 0
      ? levels.map((level) => `${level.label}: ${n(level.value)}`).join(" | ")
      : "غير متاحة";
  const newsText =
    news.length > 0
      ? news
          .map(
            (item, index) =>
              `${index + 1}. ${item.title} — ${item.source} — ${item.publishedAt}`
          )
          .join("\n")
      : "لا توجد أخبار حديثة متاحة من المصدر. لا تخترع أخبارًا.";

  return `
أنت كبير محللي المعادن الثمينة في تطبيق «جرامك»، وتكتب التحليل اليومي لسوق الذهب المصري.
التاريخ: ${displayDate(reportDate)}.

بيانات السوق الحقيقية:
- آخر جلسة مكتملة: ${snapshot.candleDate}
- شمعة الجلسة بالدولار/أونصة: افتتاح ${n(snapshot.openUsdPerOz)}، أعلى ${n(snapshot.highUsdPerOz)}، أدنى ${n(snapshot.lowUsdPerOz)}، إغلاق ${n(snapshot.closeUsdPerOz)}
- سعر الأونصة الآن (XAU/USD): ${n(snapshot.ounceUsd)} دولار — استخدمه للسعر الحالي، والشمعة أعلاه لآخر جلسة مكتملة فقط
- دولار الصاغة (سعر التحويل المحلي للذهب، وليس سعر البنك وحده): 1 دولار = ${n(snapshot.usdToEgp)} جنيه${snapshot.bankUsdToEgp ? ` (سعر البنك ${n(snapshot.bankUsdToEgp)} + فرق محلي ${n(snapshot.goldPremiumEgp ?? 0)})` : ""}
- ما يعادلها بالجنيه/جرام عيار 21: افتتاح ${n(snapshot.openEgp21)}، أعلى ${n(snapshot.highEgp21)}، أدنى ${n(snapshot.lowEgp21)}، إغلاق ${n(snapshot.closeEgp21)}
- سعر عيار 21 الآن: ${n(snapshot.currentEgp21)} ج.م، التغير عن إغلاق الجلسة ${p(snapshot.changePercent)}
- تغير الجلسة: ${p(snapshot.change1dPercent)} | آخر 7 أيام: ${p(snapshot.change7dPercent)} | آخر 30 يوم: ${p(snapshot.change30dPercent)}
- متوسط 7 أيام: ${n(snapshot.sma7Egp21)} ج.م | متوسط 20 يوم: ${n(snapshot.sma20Egp21)} ج.م
- RSI(14): ${n(snapshot.rsi14)} | التقلب اليومي (20 يوم): ${n(snapshot.volatilityPercent)}% | متوسط المدى اليومي: ${n(snapshot.avgRangePercent)}%
- أعلى/أدنى 30 يوم: ${n(snapshot.range30HighEgp21)} / ${n(snapshot.range30LowEgp21)} ج.م
- مستويات الارتكاز: ${levelsText}

أهم أخبار أمس واليوم (من Google News):
${newsText}

المطلوب: تحليل احترافي ومتوازن يشمل:
1) التحليل الفني: الاتجاه، المتوسطات، RSI، المستويات، السيناريو.
2) التحليل الأساسي: الفيدرالي، الدولار، التضخم، الطلب المحلي، البنوك المركزية، والأخبار المرفقة.
3) تحليل المشاعر: مزاج المستثمرين والتجار ودرجة من -100 إلى 100.
4) التحليل الكمي: قراءة الأرقام والتقلب واحتمالات السيناريوهات.
5) خطة عملية للمشتري والبائع.
6) المخاطر.

أرجع JSON فقط، بدون Markdown أو أي نص خارجه، بهذا الشكل:
{
  "headline": "عنوان قصير وقوي",
  "verdict": "BULLISH أو BEARISH أو NEUTRAL",
  "confidence": 0,
  "summary": "فقرة من 2-3 جمل",
  "technical": {"summary": "string", "bullets": ["string"], "score": 0},
  "fundamental": {"summary": "string", "bullets": ["string"], "score": 0},
  "sentiment": {"summary": "string", "bullets": ["string"], "score": 0, "sentimentScore": 0},
  "quantitative": {"summary": "string", "bullets": ["string"], "score": 0},
  "scenarios": [{"label": "string", "probability": 0, "description": "string"}],
  "actionPlan": ["string"],
  "risks": ["string"]
}

شروط إلزامية:
- confidence وscore من 0 إلى 100.
- sentimentScore من -100 إلى 100.
- مجموع probabilities = 100.
- 2 إلى 4 bullets لكل قسم، و3 إلى 5 نقاط في actionPlan، و2 إلى 4 في risks.
- استخدم الأخبار المرفقة فقط، ولا تخترع أي خبر أو رقم غير مذكور.
- استخدم الأرقام المذكورة فقط، ولا تذكر أنك ذكاء اصطناعي.
- اكتب بالعربية الفصحى وبأسلوب محلل مالي محترف.
`.trim();
}

function displayDateEn(dateKey: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${dateKey}T12:00:00Z`));
}

export function buildEnglishAnalysisPrompt(
  reportDate: string,
  snapshot: AnalysisSnapshot,
  levels: AnalysisLevel[],
  news: AnalysisNewsItem[]
): string {
  const levelsText =
    levels.length > 0
      ? levels.map((level) => `${level.label}: ${n(level.value)}`).join(" | ")
      : "unavailable";
  const newsText =
    news.length > 0
      ? news
          .map(
            (item, index) =>
              `${index + 1}. ${item.title} — ${item.source} — ${item.publishedAt}`
          )
          .join("\n")
      : "No recent headlines are available from the source. Do not invent news.";

  return `
You are a senior commodities and FX market analyst writing the daily English gold market report ("XAU/USD") for Adwatak (adwatak.cloud).
Date: ${displayDateEn(reportDate)}.

STRICT DATA & COMPLIANCE RULES:
1. Ground every number strictly in the market snapshot and headlines below. Never invent prices, RSI, SMAs, dates, or news events.
2. Primary pricing unit is USD per troy ounce (XAU/USD). You may mention 24K/21K per-gram USD equivalents or regional impact (Saudi Riyal peg 3.75, UAE Dirham peg 3.6725, Egypt EGP FX) only when derived from the supplied snapshot.
3. YMYL & Google E-E-A-T: write objectively and analytically. Never give personalized financial advice, guaranteed returns, or hype ("buy now", "guaranteed rally"). Use probabilistic, institutional language ("bias", "key resistance", "invalidation level").
4. Output ONLY valid raw JSON matching the exact schema below - no markdown fences, no commentary, no extra keys.

SEO & AI-OVERVIEW OPTIMIZATION:
- headline: 55-68 characters, front-load "XAU/USD" or "Gold Price" + key USD level + main macro driver.
- summary: 2 crisp sentences (150-210 characters). Sentence 1 must directly answer whether gold is up, down, or flat today with the exact current XAU/USD spot price and daily % change. Sentence 2 states the immediate pivot/resistance to watch and the main catalyst.
- scenarios: exactly 3 mutually exclusive scenarios: "Bullish Continuation", "Range-Bound Consolidation", "Bearish Pullback". Their probability integers MUST sum to exactly 100.
- Provide exactly 3 concise, data-backed bullets per section. Reference exact RSI, SMA, volatility, and support/resistance figures from the input.
- actionPlan: exactly 3 practical, neutral checklist points (1. long-term bullion accumulators, 2. short-term traders, 3. existing holders) - always anchored to exact USD levels without giving personal investment advice.
- risks: exactly 3 concrete macro/market risks (Fed rate path, DXY/US yields spike, CPI/NFP surprises, regional FX spreads).

Market snapshot:
- Last completed session: ${snapshot.candleDate}
- XAU/USD candle: open ${n(snapshot.openUsdPerOz)}, high ${n(snapshot.highUsdPerOz)}, low ${n(snapshot.lowUsdPerOz)}, close ${n(snapshot.closeUsdPerOz)}
- Current spot XAU/USD: ${n(snapshot.ounceUsd)} (use this for "today"/current price references; the candle above is the last completed session only)
- Egyptian gold-market USD/EGP (bank rate + local gold premium): ${n(snapshot.usdToEgp)}${snapshot.bankUsdToEgp ? ` (bank ${n(snapshot.bankUsdToEgp)} + premium ${n(snapshot.goldPremiumEgp ?? 0)})` : ""}
- EGP 21K equivalents: open ${n(snapshot.openEgp21)}, high ${n(snapshot.highEgp21)}, low ${n(snapshot.lowEgp21)}, close ${n(snapshot.closeEgp21)}
- Current EGP 21K: ${n(snapshot.currentEgp21)}, change vs previous close ${p(snapshot.changePercent)}
- Session change: ${p(snapshot.change1dPercent)} | 7-day: ${p(snapshot.change7dPercent)} | 30-day: ${p(snapshot.change30dPercent)}
- 7-day SMA (EGP 21K): ${n(snapshot.sma7Egp21)} | 20-day SMA: ${n(snapshot.sma20Egp21)}
- RSI(14): ${n(snapshot.rsi14)} | 20-day volatility: ${n(snapshot.volatilityPercent)}% | average daily range: ${n(snapshot.avgRangePercent)}%
- 30-day high/low (EGP 21K): ${n(snapshot.range30HighEgp21)} / ${n(snapshot.range30LowEgp21)}
- Pivot levels (EGP 21K): ${levelsText}

Headlines:
${newsText}

Return ONLY this JSON shape:
{
  "headline": "string",
  "verdict": "BULLISH" | "BEARISH" | "NEUTRAL",
  "confidence": 0,
  "summary": "string",
  "technical": {"summary": "string", "bullets": ["string", "string", "string"], "score": 0},
  "fundamental": {"summary": "string", "bullets": ["string", "string", "string"], "score": 0},
  "sentiment": {"summary": "string", "bullets": ["string", "string", "string"], "score": 0, "sentimentScore": 0},
  "quantitative": {"summary": "string", "bullets": ["string", "string", "string"], "score": 0},
  "scenarios": [
    {"label": "Bullish Continuation", "probability": 40, "description": "string"},
    {"label": "Range-Bound Consolidation", "probability": 35, "description": "string"},
    {"label": "Bearish Pullback", "probability": 25, "description": "string"}
  ],
  "actionPlan": ["string", "string", "string"],
  "risks": ["string", "string", "string"]
}

Mandatory:
- confidence and score are 0-100.
- sentimentScore is -100 to 100.
- Probabilities sum to exactly 100.
- Do not mention that you are an AI.
- Write in clear, professional English.
`.trim();
}
