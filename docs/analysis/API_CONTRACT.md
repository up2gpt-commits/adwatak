# API Contract — تحليل الذهب اليومي

**Phase 1:** هذا الملف عقد (contract) فقط. لا توجد API routes منفذة في هذه المرحلة، ولا D1/KV/Cron/FCM.  
**Base URL:** `https://adwatak.cloud`  
**Schema version:** `1`

---

## 1. القواعد العامة

| البند | القيمة |
|---|---|
| Method | `GET` فقط |
| Auth | لا يوجد — API عام للقراءة |
| Content-Type | `application/json; charset=utf-8` |
| Lang | `ar` افتراضيًا، و`en` جاهز مستقبلًا |
| Date | `YYYY-MM-DD` بتوقيت `America/New_York` |
| publishedAt | ISO 8601 UTC |
| CORS | `Access-Control-Allow-Origin: *` |
| Rate limit | مقترح: 120 request/دقيقة/IP |

### Headers موصى بها

```http
Content-Type: application/json; charset=utf-8
Cache-Control: public, max-age=60, s-maxage=300, stale-while-revalidate=600
ETag: "2026-12-04-ar-v1"
Access-Control-Allow-Origin: *
```

### الأخطاء

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "لا يوجد تقرير منشور لهذا التاريخ."
  }
}
```

| HTTP | code | المعنى |
|---|---|---|
| 400 | `INVALID_LANG` | لغة غير مدعومة |
| 400 | `INVALID_DATE` | صيغة تاريخ غير صالحة |
| 400 | `INVALID_PAGE` | رقم صفحة غير صالح |
| 404 | `NOT_FOUND` | لا يوجد تقرير |
| 500 | `INTERNAL_ERROR` | خطأ غير متوقع |

---

## 2. Endpoints

| Endpoint | الوظيفة |
|---|---|
| `GET /api/analysis/latest?lang=ar` | آخر تقرير منشور |
| `GET /api/analysis/{date}?lang=ar` | تقرير يوم محدد |
| `GET /api/analysis/archive?lang=ar&page=1&limit=8` | أرشيف التقارير |

### سلوك الويكند والأعياد

- لا يتم إنشاء تقرير جديد.
- `latest` يرجع آخر تقرير منشور مع:
  - `meta.isStale: true`
  - `meta.lastPublishedDate: "2026-12-04"`
- `date` يرجع 404 لو اليوم المطلوب لم يُنشر له تقرير.
- `archive` لا يتأثر.

---

## 3. Latest response

`GET /api/analysis/latest?lang=ar`

> المثال الكامل القابل للنسخ: [`samples/latest.json`](./samples/latest.json)

```json
{
  "schemaVersion": 1,
  "report": {
    "schemaVersion": 1,
    "date": "2026-12-04",
    "lang": "ar",
    "headline": "الذهب يتماسك فوق 5,500 جنيه.. وترقب لبيانات الوظائف الأمريكية",
    "verdict": "BULLISH",
    "confidence": 64,
    "summary": "استعاد الذهب المصري تماسكه فوق 5,500 جنيه لعيار 21 مع تراجع طفيف للدولار وترقب لبيانات الوظائف الأمريكية.",
    "snapshot": {
      "candleDate": "2026-12-03",
      "currentEgp21": 5512.4,
      "openEgp21": 5468.2,
      "highEgp21": 5532.4,
      "lowEgp21": 5451.1,
      "closeEgp21": 5487.3,
      "changePercent": 0.46,
      "ounceUsd": 3584.2,
      "usdToEgp": 50.55
    },
    "levels": [
      { "label": "دعم أول", "value": 5481.93, "kind": "support" },
      { "label": "ارتكاز", "value": 5487.3, "kind": "pivot" },
      { "label": "مقاومة أولى", "value": 5557.06, "kind": "resistance" }
    ],
    "sections": {
      "technical": {
        "title": "التحليل الفني",
        "summary": "الهيكل اليومي صاعد فوق المتوسطات القصيرة.",
        "bullets": [
          "السعر فوق متوسط 7 أيام عند 5,468.",
          "RSI عند 54.2 في منطقة محايدة."
        ],
        "score": 58
      },
      "fundamental": {
        "title": "التحليل الأساسي",
        "summary": "تراجع طفيف للدولار وطلب محلي مستقر.",
        "bullets": [
          "ضعف الدولار يرفع جاذبية الذهب.",
          "بيانات الوظائف الأمريكية قد تحسم الاتجاه."
        ],
        "score": 47
      },
      "sentiment": {
        "title": "المشاعر والمعنويات",
        "summary": "مزاج السوق إيجابي بحذر.",
        "bullets": [
          "مؤشر المشاعر عند +18 من 100.",
          "المستثمر قصير الأجل يفضل الشراء على دفعات."
        ],
        "score": 52,
        "sentimentScore": 18
      },
      "quantitative": {
        "title": "التحليل الكمي",
        "summary": "التقلب اليومي عند 1.7% وهو تقلب معتدل.",
        "bullets": [
          "المسافة إلى المقاومة الأولى 0.8%.",
          "الاختراق يحتاج إغلاقًا يوميًا فوق 5,557."
        ],
        "score": 61
      }
    },
    "scenarios": [
      {
        "label": "استمرار الصعود",
        "probability": 45,
        "description": "إغلاق فوق 5,557 يفتح الطريق نحو 5,682."
      },
      {
        "label": "تذبذب عرضي",
        "probability": 35,
        "description": "حركة بين 5,451 و5,557 لحين ظهور محفز."
      },
      {
        "label": "تصحيح مؤقت",
        "probability": 20,
        "description": "كسر 5,451 يدفع السعر نحو 5,356."
      }
    ],
    "actionPlan": [
      "الشراء على دفعات عند 5,470 و5,420.",
      "انتظار إغلاق فوق 5,557 قبل زيادة المراكز.",
      "مراقبة 5,682 كأول محطة لجني الأرباح."
    ],
    "risks": [
      "بيانات وظائف أمريكية قوية قد ترفع الدولار.",
      "تقلبات أسعار الصرف المحلية.",
      "ضعف السيولة في نهاية الأسبوع."
    ],
    "news": [
      {
        "title": "الذهب يترقب بيانات الوظائف الأمريكية",
        "source": "Reuters",
        "url": "https://www.reuters.com/markets/commodities/",
        "publishedAt": "2026-12-04T09:20:00Z"
      },
      {
        "title": "أسعار الذهب في مصر اليوم الجمعة",
        "source": "اليوم السابع",
        "url": "https://www.youm7.com/",
        "publishedAt": "2026-12-04T08:45:00Z"
      }
    ],
    "sources": ["Google News", "LBMA", "البنك المركزي المصري"],
    "isFallback": false,
    "publishedAt": "2026-12-04T15:31:00Z",
    "url": "https://adwatak.cloud/analysis/2026-12-04",
    "nextExpectedAt": "2026-12-07T15:30:00Z"
  },
  "meta": {
    "generatedAt": "2026-12-04T15:31:12Z",
    "isStale": false,
    "lastPublishedDate": "2026-12-04",
    "cache": {
      "etag": "\"2026-12-04-ar-v1\"",
      "maxAge": 60,
      "staleWhileRevalidate": 600
    }
  }
}
```

---

## 4. Date response

`GET /api/analysis/2026-12-03?lang=ar`

نفس `AnalysisResponse` بالكامل، مع اختلاف `report.date` و`report.url` وبيانات اليوم.

> المثال الكامل: [`samples/date-2026-12-03.json`](./samples/date-2026-12-03.json)

- لو التاريخ غير موجود → `404 NOT_FOUND`.
- لو التاريخ غير صالح (`2026-13-40`) → `400 INVALID_PAGE` أو `404` حسب التنفيذ.
- لو اليوم عطلة → لا يوجد تقرير جديد، و`latest` هو الذي يرجع آخر تقرير.

---

## 5. Archive response

`GET /api/analysis/archive?lang=ar&page=1&limit=8`

> المثال الكامل: [`samples/archive.json`](./samples/archive.json)

```json
{
  "schemaVersion": 1,
  "items": [
    {
      "date": "2026-12-04",
      "lang": "ar",
      "headline": "الذهب يتماسك فوق 5,500 جنيه.. وترقب لبيانات الوظائف الأمريكية",
      "verdict": "BULLISH",
      "confidence": 64,
      "summary": "استعاد الذهب المصري تماسكه فوق 5,500 جنيه لعيار 21.",
      "publishedAt": "2026-12-04T15:31:00Z",
      "isFallback": false,
      "url": "https://adwatak.cloud/analysis/2026-12-04"
    },
    {
      "date": "2026-12-03",
      "lang": "ar",
      "headline": "الذهب يتراجع مع ارتفاع الدولار.. والدعم عند 5,450 جنيه",
      "verdict": "BEARISH",
      "confidence": 58,
      "summary": "تراجع الذهب المصري مع صعود الدولار أمام الجنيه.",
      "publishedAt": "2026-12-03T15:31:00Z",
      "isFallback": false,
      "url": "https://adwatak.cloud/analysis/2026-12-03"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 8,
    "total": 3,
    "hasMore": false
  }
}
```

### Pagination

| Param | Default | Max | ملاحظات |
|---|---|---|---|
| `page` | `1` | — | يبدأ من 1 |
| `limit` | `8` | `50` | لو أكبر من 50 يتم قصّه |

---

## 6. Schema

### `AnalysisReport`

| Field | Type | Notes |
|---|---|---|
| `schemaVersion` | `1` | ثابت في MVP |
| `date` | `string` | `YYYY-MM-DD` بتوقيت NY |
| `lang` | `"ar" \| "en"` | `ar` فقط في MVP |
| `headline` | `string` | عنوان التقرير |
| `verdict` | `"BULLISH" \| "BEARISH" \| "NEUTRAL"` | — |
| `confidence` | `number` | 0–100 |
| `summary` | `string` | 2–3 جمل |
| `snapshot` | `AnalysisSnapshot` | بيانات الجلسة |
| `levels` | `AnalysisLevel[]` | دعم/مقاومة/ارتكاز |
| `sections` | `AnalysisSections` | 4 أقسام |
| `scenarios` | `AnalysisScenario[]` | مجموع الاحتمالات 100 |
| `actionPlan` | `string[]` | 2–5 خطوات |
| `risks` | `string[]` | 2–4 مخاطر |
| `news` | `AnalysisNewsItem[]` | أخبار المصدر |
| `sources` | `string[]` | مصادر البيانات |
| `isFallback` | `boolean` | تقرير احتياطي |
| `publishedAt` | `string` | ISO UTC |
| `url` | `string` | URL ثابت على الموقع |
| `nextExpectedAt` | `string` | ISO UTC |

### `AnalysisSnapshot`

| Field | Type |
|---|---|
| `candleDate` | `string` |
| `currentEgp21` | `number` |
| `openEgp21` | `number` |
| `highEgp21` | `number` |
| `lowEgp21` | `number` |
| `closeEgp21` | `number` |
| `changePercent` | `number` |
| `ounceUsd` | `number` |
| `usdToEgp` | `number` |

### `AnalysisSection`

| Field | Type | Notes |
|---|---|---|
| `title` | `string` | — |
| `summary` | `string` | — |
| `bullets` | `string[]` | — |
| `score` | `number` | 0–100 |
| `sentimentScore` | `number?` | للقسم sentiment فقط، -100 إلى 100 |

### `AnalysisLevel`

```json
{ "label": "دعم أول", "value": 5481.93, "kind": "support" }
```

`kind`: `support` | `resistance` | `pivot`

### `AnalysisScenario`

```json
{ "label": "استمرار الصعود", "probability": 45, "description": "..." }
```

`probability`: 0–100، ومجموع كل السيناريوهات = 100.

---

## 7. Mapping إلى تطبيق جرامك

| API | تطبيق جرامك |
|---|---|
| `report.date` | `DailyAnalysisReport.date` |
| `report.lang` | `DailyAnalysisReport.language` (`"ar"` / `"en"`) |
| `report.snapshot` | `DailyMarketSnapshot` |
| `report.levels` | `List<DailyPriceLevel>` |
| `report.sections.technical` | `DailyAnalysisSection` |
| `report.sections.fundamental` | `DailyAnalysisSection` |
| `report.sections.sentiment` | `DailyAnalysisSection` + `sentimentScore` |
| `report.sections.quantitative` | `DailyAnalysisSection` |
| `report.scenarios` | `List<DailyScenario>` |
| `report.actionPlan` | `List<String>` |
| `report.risks` | `List<String>` |
| `report.news` | `List<DailyNewsItem>` |
| `report.sources` | `List<String>` |
| `report.isFallback` | `DailyAnalysisReport.isFallback` |
| `report.publishedAt` | للعرض في الهيدر |
| `report.url` | مشاركة/فتح على الموقع |

> التطبيق هيحتاج Adapter صغير في phase 2 لأنه بيستخدم `language` بدل `lang`، لكن كل الحقول موجودة.

---

## 8. Caching / ETag

- أول response: `200` + `ETag`.
- الطلب التالي بـ`If-None-Match` المطابق: `304 Not Modified` بدون body.
- `ETag` يتغير مع كل نشر جديد أو تعديل جوهري.
- `stale-while-revalidate=600` يسمح للـCDN بتقديم النسخة القديمة أثناء التحديث.

---

## 9. Sample files

| File | الغرض |
|---|---|
| [`samples/latest.json`](./samples/latest.json) | أحدث تقرير — مثال كامل |
| [`samples/date-2026-12-03.json`](./samples/date-2026-12-03.json) | تقرير يوم محدد — نفس الشكل |
| [`samples/archive.json`](./samples/archive.json) | الأرشيف + pagination |
| [`samples/error-404.json`](./samples/error-404.json) | شكل الخطأ |

---

## 10. Phase 2 (not implemented here)

- D1 table `daily_reports` + KV `analysis:latest:ar`.
- Cron 14:30/15:30 UTC مع فحص `America/New_York`.
- FCM topic `daily-analysis-ar`.
- API routes فعلية.
- إضافة `en` بنفس الـschema.
