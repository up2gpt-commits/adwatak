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
- سعر الصرف: 1 دولار = ${n(snapshot.usdToEgp)} جنيه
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
