# تقرير إصلاحات تدقيق SEO — adwatak.cloud

**التاريخ:** 2026-10-18 · **النطاق:** 738 رابطًا من خريطة الموقع · **الحالة:** تم النشر على الإنتاج والتحقق منه مباشرةً.

## المنهجية
- كل الأرقام مأخوذة من **زحف حي** لخريطة الموقع، لا من قراءة الكود:
  `python3 scripts/seo_audit_full.py --out /tmp/audit_*.json` (تجاهل `aggregate_rating_bad`، وقياس الكلمات بعد إزالة `<script>` واقتصاص `<body>`).
- كل إصلاح تم التحقق منه بـ `curl` على النطاق الحي `https://adwatak.cloud` بعد النشر عبر `python3 scripts/vdeploy.py`.
- بوابات الجودة قبل كل نشر: `npx tsc --noEmit` (نجاح) و `npx next build` (نجاح — 772 صفحة ثابتة).

## النتائج قبل/بعد (زحف حي، 738 رابطًا)

| المؤشر | قبل | بعد |
|---|---|---|
| روابط غير 200 | 0 | 0 |
| عناوين > 60 حرفًا | **48** | **0** |
| أوصاف ميتا < 120 حرفًا | **292** | **0** |
| صفحات رقيقة < 400 كلمة | **69** | **21** (صفحات قانونية/اتصال فقط) |
| صفحات بها FAQPage schema | 666 | **707** |
| أخطاء JSON-LD | 0 | 0 |
| `aggregateRating` مُلفّق | موجود على كل صفحة أداة | **مُزال بالكامل** |

## الإصلاحات بالتفصيل

### 1. إزالة `aggregateRating` المُلفّق (سبام البيانات المنظمة)
- كان مضافًا بشكل ثابت (4.8 / 87) على كل صفحة أداة من مصدرين:
  - `src/app/components/StructuredData.tsx` دالة `toolSchema`
  - `src/app/lib/tool-metadata.ts` دالة `generateToolSchemas`
- لا يوجد نظام تقييم حقيقي ⇒ تم الحذف من المصدرين (مع إبقاء `offers`).
- تحقق حي: لا وجود لأي `@type:"AggregateRating"` في صفحات الأدوات.

### 2. تقصير العناوين الطويلة (48 → 0)
- القالب الجذري يضيف `— أدواتك`، لذا يجب أن يكون عنوان الصفحة ≤ 50 حرفًا.
- صُحّحت 55 عنوانًا (about/contact/privacy/terms + كل عناوين الفئات الـ35 في 5 لغات) عبر `/tmp/fix_titles.py`، مع إصلاح فساد نصّي (حروف صينية داخل عنوان الشروط العربي، `أداه Islamic`) وتقصير عنواني `fr/privacy` و`fr/terms`.

### 3. توسيع أوصاف الميتا إلى 140–160 حرفًا (292 → 0)
- **455 وصفًا** = 91 أداة × 5 لغات في `src/app/lib/tool-metadata.ts` (`descAr/En/Tr/Id/Fr`) عبر `/tmp/gen_all_descs.py` + `/tmp/repair_descs.py` + `/tmp/apply_all_descs.py`.
- **35 وصفًا للفئات** في صفحات `/category/*`.
- **14 مقتطف مدونة** في `blog*.ts` + **17 صفحة ثابتة** (الرئيسية، فهرسي المدونة، terms/privacy/contact لكل اللغات).
- عُدّلت `generateToolMetadata` في `src/app/lib/tool-meta-seo.ts` لتختار الأطول بين وصف السجل ووصف `TOOLS_META` (تفاديًا لارتداد التحسين).

### 4. الصفحات الرقيقة (69 → 21)
- **AR keyword-research (171 كلمة):** كان `seoContent` مُعرّفًا لكنه غير مُصيَّر أبدًا ولا FAQ. أُضيف `SEOContent` + `FAQSection` بمحتوى عربي (5 فقرات + 10 أسئلة) + `faqSchema` → **950 كلمة**.
- **23 زوجًا لغويًا رقيقًا:** أُنشئ سجل جانبي `src/app/lib/tool-seo/extra.ts` يحتوي ترجمة الأقسام العميقة (H2) من العربية إلى tr/en/id/fr، ويُدمج في `src/app/lib/tool-seo/index.ts` بإلحاق الأقسام بدل استبدالها.
  مثال: `tr/percentage-calculator` 320 → **541 كلمة**، `fr/pdf-compressor` 373 → **456**، `tr/word-counter` 315 → **1724**.
- **5 صفحات فئات رقيقة** أُثرِيت بقسم H2 + فقرتين (مثل `/category/converters` 277 → **366**).
- المتبقي (21) هي صفحات **قانونية/اتصال/about** بطبيعتها utilitarian (280–355 كلمة) — لم نضِف حشوًا لها عن قصد.

### 5. مخططات FAQPage للفئات (35 صفحة)
- أُضيف `faqJsonLd` (FAQPage) إلى كل صفحات الفئات الـ35.
- عربي: استُخدمت الأسئلة المرئية الموجودة (مصدر حقيقة واحد، دون تكرار).
- غير عربي + الفئات الفارغة: أُضيفت **أسئلة مرئية مترجمة** (4 لكل فئة) + المخطط، كي لا يعتمد المخطط على أسئلة غير موجودة في الـDOM.

### 6. الأسئلة الشائعة لصفحات الاتصال
- أُضيف قسم FAQ مرئي (3 أسئلة مترجمة) + `FAQPage` schema لكل صفحات `/contact` الخمس.

### 7. تدويل محتوى المدونة
- ترجمة **3 مقالات** كانت إنجليزية بالكامل تحت روابط id/tr (`islamic-inheritance-distribution-guide`, `zakat-on-cryptocurrency-digital-assets-2026` في `blog-id.ts`؛ `zakat-on-stocks-investment-portfolios-2026` في `blog-tr.ts`).
- تصحيح **9 حقول** وصف/عنوان إنجليزية متسرّبة إلى FR/ID عبر `/tmp/translate_blog_meta.py`.

### 8. مسار صورة OG العربي
- كان يعيد 307 إلى `http://localhost:3000/...` (تسريب مضيف محلي في وضع static).
- الآن يخدم بايتات الصورة مباشرة (fallback إلى `public/og-ar.png`).
- تحقق حي: `curl -D- /og/qibla-lens` → **200** بنوع `image/png` (و`/og/gold-calculator` → **200** `image/jpeg`).

### 9. تنظيف
- حُذفت ملفات نسخ قديمة متعقَّبة في git (`.bak`, `.bak2`, `.bak3`, `.bak-catfix`, `.bak-css`) كانت تحتوي المخططات المُلفّقة القديمة.

## أدلة التحقق الحية
```bash
# لا تقييمات مُلفّقة + FAQPage موجود
curl -sL https://adwatak.cloud/tools/keyword-research | grep -c AggregateRating   # 0
curl -sL https://adwatak.cloud/tools/keyword-research | grep -c FAQPage           # 1

# مسار صورة OG
curl -sL -D- -o /dev/null https://adwatak.cloud/og/qibla-lens                      # HTTP 200, image/png

# فئة بها مخطط FAQPage
curl -sL https://adwatak.cloud/category/converters | grep -o '@type":"FAQPage"'    # موجود
```

## ما لم يُغيَّر عن قصد
- **لم يُلمس منطق كشف اللغة في `src/proxy.ts`** (حِمل حرج للتوجيه/hreflang).
- صفحات قانونية/اتصال/about رقيقة بحكم طبيعتها — تُركت دون حشو.
- `blog-extra.ts` قوالب RTL — تُركت بلا حشو.
