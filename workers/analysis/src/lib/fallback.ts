import type { AiPayloadParsed } from "../schema";
import type {
  AnalysisLevel,
  AnalysisNewsItem,
  AnalysisSnapshot,
  AnalysisVerdict,
} from "../types";

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

function n(value: number): string {
  return numberFormat.format(value);
}

function verdictFor(snapshot: AnalysisSnapshot): AnalysisVerdict {
  if (snapshot.currentEgp21 > snapshot.sma7Egp21 * 1.002) return "BULLISH";
  if (snapshot.currentEgp21 < snapshot.sma7Egp21 * 0.998) return "BEARISH";
  return "NEUTRAL";
}

export function buildFallbackPayload(
  snapshot: AnalysisSnapshot,
  levels: AnalysisLevel[],
  news: AnalysisNewsItem[]
): AiPayloadParsed {
  const verdict = verdictFor(snapshot);
  const support = levels.find((level) => level.kind === "support");
  const resistance = levels.find((level) => level.kind === "resistance");
  const supportText = support ? n(support.value) : n(snapshot.lowEgp21);
  const resistanceText = resistance
    ? n(resistance.value)
    : n(snapshot.highEgp21);

  const technicalSummary =
    snapshot.currentEgp21 >= snapshot.sma7Egp21
      ? `السعر فوق متوسط 7 أيام عند ${n(snapshot.sma7Egp21)}، والاتجاه قصير الأجل يميل للصعود. RSI عند ${n(snapshot.rsi14)} والمقاومة الأولى عند ${resistanceText}.`
      : `السعر تحت متوسط 7 أيام عند ${n(snapshot.sma7Egp21)}، والضغط الهابط أقرب. RSI عند ${n(snapshot.rsi14)} والدعم الأول عند ${supportText}.`;

  const goldFxText = `دولار الصاغة عند ${n(snapshot.usdToEgp)} جنيه للدولار${
    snapshot.bankUsdToEgp
      ? ` (سعر البنك ${n(snapshot.bankUsdToEgp)} + فرق محلي ${n(
          snapshot.goldPremiumEgp ?? 0
        )})`
      : ""
  }`;

  const fundamentalSummary =
    news.length > 0
      ? `${goldFxText}، والأخبار المرفقة تشير إلى ${news[0]?.title || "تحركات سوقية مهمة"}. الطلب المحلي والمخاطر الجيوسياسية يحددان قوة الاتجاه.`
      : `${goldFxText}، ولا توجد أخبار حديثة كافية. الطلب المحلي والمخاطر الجيوسياسية يحددان قوة الاتجاه.`;

  return {
    headline:
      verdict === "BULLISH"
        ? `الذهب يتماسك فوق ${n(snapshot.currentEgp21)} جنيه.. والأنظار على ${resistanceText}`
        : verdict === "BEARISH"
          ? `الذهب يختبر ${supportText} جنيه.. والضغط البيعي قائم`
          : `الذهب يتداول قرب ${n(snapshot.currentEgp21)} جنيه.. وسوق ينتظر محفزًا`,
    verdict,
    confidence: 50,
    summary: `تقرير احتياطي مبني على بيانات السوق المتاحة. عيار 21 عند ${n(
      snapshot.currentEgp21
    )} ج.م بتغير ${snapshot.changePercent > 0 ? "+" : ""}${n(
      snapshot.changePercent
    )}%، مع دعم قريب عند ${supportText} ومقاومة عند ${resistanceText}.`,
    technical: {
      summary: technicalSummary,
      bullets: [
        `متوسط 7 أيام: ${n(snapshot.sma7Egp21)} ج.م | متوسط 20 يوم: ${n(
          snapshot.sma20Egp21
        )} ج.م.`,
        `RSI(14): ${n(snapshot.rsi14)} — ${snapshot.rsi14 > 70 ? "منطقة تشبع شرائي" : snapshot.rsi14 < 30 ? "منطقة تشبع بيعي" : "منطقة محايدة"}.`,
        `الدعم الأول ${supportText} والمقاومة الأولى ${resistanceText}.`,
      ],
      score: verdict === "BULLISH" ? 58 : verdict === "BEARISH" ? 42 : 50,
    },
    fundamental: {
      summary: fundamentalSummary,
      bullets: [
        `دولار الصاغة عند ${n(snapshot.usdToEgp)}، وأي تحرك فيه ينعكس مباشرة على عيار 21.`,
        news.length > 0
          ? `أهم خبر: ${news[0]?.title} — ${news[0]?.source}.`
          : "لا توجد أخبار حديثة متاحة من المصدر.",
        "الطلب المحلي على السبائك والمشغولات يحدد حجم السيولة وقوة الاتجاه.",
      ],
      score: 50,
    },
    sentiment: {
      summary:
        "مؤشر المشاعر محايد في النسخة الاحتياطية؛ لا توجد إشارة كمية كافية لتأكيد تفاؤل أو خوف قوي.",
      bullets: [
        "المستثمر قصير الأجل يفضل انتظار تأكيد الاتجاه قبل زيادة المراكز.",
        "المستثمر طويل الأجل يركز على الشراء التدريجي والسبائك المغلفة.",
        "تقلب الأسعار حول الدعم والمقاومة قد يزيد التردد.",
      ],
      score: 50,
      sentimentScore: 0,
    },
    quantitative: {
      summary: `التقلب اليومي ${n(snapshot.volatilityPercent)}% ومتوسط المدى ${n(
        snapshot.avgRangePercent
      )}%. النطاق الأخير بين ${n(snapshot.range30LowEgp21)} و${n(
        snapshot.range30HighEgp21
      )} ج.م.`,
      bullets: [
        `تغير الجلسة ${snapshot.change1dPercent > 0 ? "+" : ""}${n(
          snapshot.change1dPercent
        )}% | آخر 7 أيام ${snapshot.change7dPercent > 0 ? "+" : ""}${n(
          snapshot.change7dPercent
        )}%.`,
        `تغير 30 يوم ${snapshot.change30dPercent > 0 ? "+" : ""}${n(
          snapshot.change30dPercent
        )}%.`,
        `المسافة إلى الدعم ${supportText} والمقاومة ${resistanceText} تحدد المخاطرة/العائد.`,
      ],
      score: 50,
    },
    scenarios:
      verdict === "BULLISH"
        ? [
            {
              label: "استمرار الصعود",
              probability: 45,
              description: `إغلاق فوق ${resistanceText} يفتح مساحة لمزيد من الصعود.`,
            },
            {
              label: "تذبذب عرضي",
              probability: 35,
              description: `حركة بين ${supportText} و${resistanceText} لحين ظهور محفز.`,
            },
            {
              label: "تصحيح مؤقت",
              probability: 20,
              description: `كسر ${supportText} يدفع السعر لاختبار دعم أعمق.`,
            },
          ]
        : verdict === "BEARISH"
          ? [
              {
                label: "استمرار التصحيح",
                probability: 40,
                description: `كسر ${supportText} يزيد الضغط الهابط.`,
              },
              {
                label: "تذبذب عرضي",
                probability: 35,
                description: `حركة بين ${supportText} و${resistanceText}.`,
              },
              {
                label: "ارتداد مؤقت",
                probability: 25,
                description: `العودة فوق ${resistanceText} تلغي الضغط الهابط مؤقتًا.`,
              },
            ]
          : [
              {
                label: "تذبذب عرضي",
                probability: 45,
                description: `استمرار الحركة بين ${supportText} و${resistanceText}.`,
              },
              {
                label: "اختراق صاعد",
                probability: 30,
                description: `إغلاق فوق ${resistanceText} يفتح مزيدًا من الصعود.`,
              },
              {
                label: "كسر هابط",
                probability: 25,
                description: `كسر ${supportText} يفتح اختبار دعم أعمق.`,
              },
            ],
    actionPlan: [
      "وزّع الشراء على مرحلتين أو ثلاث بدل الدخول بكامل السيولة مرة واحدة.",
      `انتظر تثبيت السعر فوق ${resistanceText} قبل زيادة المراكز، أو استخدم ${supportText} كمنطقة دفاع.`,
      "راقب الدولار/جنيه والأخبار الأمريكية؛ أي مفاجأة قد تلغي الإشارة الفنية.",
    ],
    risks: [
      "تغير مفاجئ في توقعات الفائدة أو الدولار قد يسبق أي إشارة فنية.",
      "تحركات USD/EGP قد تغيّر السعر المحلي بشكل لا يعكسه الذهب العالمي وحده.",
      "الأحداث الجيوسياسية قد تسبب فجوات سعرية وتزيد التقلب.",
    ],
  };
}
