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

---

# الجولة الثانية (Round 2)

**التاريخ:** 2026-10-18 · **الالتزام:** `fae05b3` · **النشر:** Vercel production `dpl_3Bgksz52HNZM7p5KK5eGrUV9Epw1` → `https://adwatak.cloud` (READY).
أُغلقت البنود المتبقية من الجولة الأولى: عنصر AdSense المحقون قبل الموافقة، وإثراء صفحات about/contact في اللغات الخمس.

## البند A — إزالة محمّل AdSense السابق للموافقة

`src/app/layout.tsx` كان يحقن `pagead2.googlesyndication.com/.../adsbygoogle.js?client=ca-pub-…`.
وفق قواعد `seo-audit-repair` (Step 2: Remove Premature AdSense Code) لا يجوز وجود كود الإعلانات قبل الموافقة.

- استُبدل وسم `<script async src=…adsbygoogle.js…></script>` بتعليق JSX واضح لموضع إعادة الإضافة:
  `{/* Google AdSense — removed pending approval; re-add after AdSense approves the site */}`
- **لم يُمَس سكربت Google Analytics** ولا أي شيء آخر في الـlayout.
- دليل حي (على الصفحات العشر المُثراة + عيّنة أدوات/مدونة/فئة): `adsbygoogle` = **0**، و`pagead2` = **0** في كل الصفحات المفحوصة.

## البند B — إثراء صفحات about/contact (5 لغات = 10 صفحات)

أُعيد كتابة المحتوى بعربية فصحى وأصلية في كل لغة (لا ترجمة آلية، لا حشو، لا تكرار فقرات بين اللغات، ولا حقائق ملفّقة — لا عناوين/هواتف/أعداد فريق/تواريخ/أرقام مستخدمين).

**صفحات About:** تعريف أدواتك، لمن وُجّهت، لماذا بُنيت، الفئات السبع (حاسبات/محوّلات/يومية/إسلامية/نصوص/مولّدات/مطوّرين)، كيف تعمل الأدوات وكيف تُصان الخصوصية (تنفيذ داخل المتصفح، والطلب وحده للأدوات التي تحتاج بيانات لحظية)، الإبلاغ عن الأخطاء واقتراح الأدوات، + FAQ مرئي (4 أسئلة) مع `FAQPage` schema.

**صفحات Contact:** وسائل الوصول، وقت الرد، ما يجب تضمينه في بلاغ الخطأ، إرشادات اقتراح الأدوات، استفسارات الإعلان/الشراكة، + FAQ مرئي (5 أسئلة) مع `FAQPage` schema، مع الإبقاء على نموذج المراسلة.

### أعداد الكلمات قبل/بعد (زحف حي، بعد إزالة `<script>` واقتصاص `<body>`)

| الصفحة | قبل | بعد |
|---|---:|---:|
| `/about` | 330 | **747** |
| `/contact` | 290 | **552** |
| `/en/about` | 355 | **920** |
| `/en/contact` | 336 | **714** |
| `/tr/about` | 325 | **744** |
| `/tr/contact` | 298 | **538** |
| `/id/about` | 350 | **834** |
| `/id/contact` | 308 | **617** |
| `/fr/about` | 429 | **1034** |
| `/fr/contact` | 349 | **735** |

(«قبل» من زحف `/tmp/audit_done.json` قبل التغيير، «بعد» من زحف حي على النطاق بعد النشر. كل الصفحات العشر تجاوزت عتبة 500 كلمة.)

## أدلة التحقق الحية (فعليًا)

### 1) غياب `adsbygoogle` في كل أنحاء الموقع
```bash
curl -sL https://adwatak.cloud/en | grep -c adsbygoogle          # 0
for u in /about /contact /en/about /en/contact /tr/about /tr/contact \
         /id/about /id/contact /fr/about /fr/contact; do
  echo "$u $(curl -sL https://adwatak.cloud$u | grep -c adsbygoogle)"
done   # كلها 0
# عيّنة أدوات/مدونة/فئة:
#   /en/tools/age-calculator  → adsbygoogle=0  pagead2=0
#   /tr/tools/zakat-calculator→ adsbygoogle=0  pagead2=0
#   /tools/qr-generator       → adsbygoogle=0  pagead2=0
#   /en/blog                  → adsbygoogle=0  pagead2=0
#   /category/calculators     → adsbygoogle=0  pagead2=0
```

### 2) عتبة الكلمات + سلامة canonical/TITLE/H1/FAQPage (كود HTTP)
```text
page           code words H1 FAQ BC ads canon
/               200  1212  1   0  0   0 https://adwatak.cloud
/about          200   747  1   1  1   0 https://adwatak.cloud/about
/contact        200   552  1   1  1   0 https://adwatak.cloud/contact
/en/about       200   920  1   1  1   0 https://adwatak.cloud/en/about
/en/contact     200   714  1   1  1   0 https://adwatak.cloud/en/contact
/tr/about       200   744  1   1  1   0 https://adwatak.cloud/tr/about
/tr/contact     200   538  1   1  1   0 https://adwatak.cloud/tr/contact
/id/about       200   834  1   1  1   0 https://adwatak.cloud/id/about
/id/contact     200   617  1   1  1   0 https://adwatak.cloud/id/contact
/fr/about       200  1034  1   1  1   0 https://adwatak.cloud/fr/about
/fr/contact     200   735  1   1  1   0 https://adwatak.cloud/fr/contact
ALL LIVE CHECKS PASS: True
```
- لا صفحة أعادت غير **200**؛ H1 واحد لكل صفحة؛ `BreadcrumbList` واحد؛ `FAQPage` واحد على كل صفحة من العشر.
- hreflang (6 بدائل لكل صفحة) والعناوين الحالية باقية كما هي دون مساس (لم تُغيَّر حقول `metadata`).

### 3) سطر إخراج النشر (Vercel)
```text
Build Completed in /vercel/output [3m]
Production      https://adawatak-onuw3jslk-up2gpt-8789s-projects.vercel.app
▲ Aliased         https://adwatak.cloud
  "productionUrl": "https://adwatak.cloud",
  "readyState": "READY",
  "target": "production"
تم النشر ✅
```

### 4) بوابات ما قبل النشر
`npx tsc --noEmit` (نجاح، بلا مخرجات) · `npx next build` (نجاح) · قياس محلي على `next start` قبل النشر أثبت العشر صفحات ≥ 500 كلمة (538–1034).

## قائمة جاهزية AdSense المُحدَّثة

| # | البند | الحالة |
|---|---|---|
| 1 | صفحات الخصوصية + الشروط + الاتصال في كل اللغات (+ ذكر كوكيز AdSense في الخصوصية) | ✅ (الجولة 1) |
| 2 | **إزالة كود AdSense المحقون قبل الموافقة** | ✅ **تم هذه الجولة** (`adsbygoogle`=0 في كل الصفحات) |
| 3 | عمق محتوى صفحات الأدوات (500+ كلمة) + إثراء about/contact | ✅ (الجولة 1 + هذه الجولة) |
| 4 | إزالة صفحات «قريبًا» من خريطة الموقع | ✅ (الجولة 1) |
| 5 | روابط الاتصال تشير لصفحات حقيقية | ✅ (الجولة 1) |
| 6 | `aggregateRating` مُلفّق | ✅ مُزال بالكامل (الجولة 1) |

## ما تبقّى يحتاج إجراءً في لوحة AdSense (لا كود)
1. **الانتظار 24–48 ساعة** حتى يُعيد Googlebot الزحف إلى `adwatak.cloud`.
2. فتح لوحة AdSense في **Chrome** (لا متصفح يحجب الإعلانات) → Sites → `adwatak.cloud`.
3. تأكيد «لقد أصلحت المشاكل» ثم **Request Review**. المدة المتوقعة للمراجعة اليدوية: 2–4 أسابيع.
4. **لا تُعِد إضافة وسم AdSense** إلى `src/app/layout.tsx` إلا بعد الموافقة (موضع التعليق محجوز لذلك).

## ما لم يُغيَّر عن قصد (الجولة 2)
- منطق `src/proxy.ts` لم يُمَس. سكربت Google Analytics لم يُمَس.
- صفحات الخصوصية/الشروط (boilerplate) تُركت دون حشو.
- حقول `metadata` (العنوان/الوصف/canonical/hreflang) للصفحات العشر تُركت كما ضُبطت في الجولة 1.

---

# الجولة الثالثة (Round 3) — الربط الداخلي متعدد اللغات + FAQ المدونة التركية

قياس حي أولًا (`scripts/seo_audit_full.py` → 738 صفحة، `seo_keyword_coverage.py` = 120/120، زحف رسم بياني للروابط الداخلي)، ثم بناء أعلى البنود قيمةً ونشرها والتحقق منها على النطاق الحي.

## القائمة المرتّبة للفرص (مرتبة بالأثر × الجهد)

| # | المحور | الفرصة | الأثر | القرار |
|---|---|---|---|---|
| 1 | ربط داخلي | 23 صفحة يتيمة (بلا أي رابط داخلي وارد): 7 `fr/category/*` + 7 `id/category/*` + 7 مقالات `fr/blog/*` + أداتان عربيتان | عالٍ | ✅ بُني |
| 2 | فجوة متعدد اللغات | 6 مقالات مدونة تركية بلا FAQ ظاهر وبلا مخطط `FAQPage` | متوسط-عالٍ | ✅ بُني |
| 3 | عُمق محتوى | وسيط كلمات الأدوات (ar 958/en 832/tr 628/fr 830) — `tr` الأضعف | متوسط | ⏳ الجولة القادمة (محتوى، ليس قالبًا) |
| 4 | عُمق محتوى | فئتا `ar` الرقيقتان: `/category/converters` (366 كلمة) و `/category/generators` (362) | منخفض-متوسط | ⏳ الجولة القادمة |
| 5 | فجوات كلمات مفتاحية | `seo_keyword_coverage.py` = **120/120 (100%)**؛ كل عبارات الطبقة الثالثة موجودة فعليًا على الصفحات الحية | — | ⛔ مُغلَق |
| 6 | صحة الزحف | 6 صفحات `non-200` في الجولة السابقة — كلها أخطاء جلب عابرة (status 0) تعود 200 | منخفض | ⛔ ليس عيبًا حقيقيًا |

## ما بُني هذه الجولة

**1) إصلاح جذر مشكلة الروابط اليتيمة في مسار التنقّل (`Breadcrumb.tsx`)**
كانت مكوّنات `Client.tsx` في `fr`/`id` تستدعي `<Breadcrumb/>` **دون تمرير اللغة**، فيسقط المكوّن إلى الافتراضي `/en` — ما ولّد 14 رابط فئة + وجّه عناوين الأدوات إلى `/en`. الآن المكوّن **يستنبط اللغة من المسار** (`usePathname` + `langFromPath`، نفس نمط `SEOContent.tsx`)، إضافةً إلى **خريطة أسماء فئات مترجمة** (`calculatrices`→`calculators`، `developer-tools`→`dev`، `outils-utilitaires`→`daily` …) لأن بعض الصفحات كانت تمرّر شرائح فئات فرنسية/إندونيسية لا تُطابق المفاتيح، فلا يُرسل أي رابط فئة أصلًا. نتيجةً لذلك: **كل الصفحات الـ455 في اللغات الخمس** تبني رابط فئة صحيحًا الآن — دون تحرير أي من ملفات الـClient.

**2) إصلاح فهرس مدونة الفرنسية (`fr/blog/page.tsx`)**
كانت كل روابط المقالات تشير إلى `/en/blog/${slug}` (نسخة إنجليزية) وواجهة إنجليزية. صُحّحت إلى `/fr/blog/${slug}` (33 رابطًا) مع تعريب كامل (العنوان، «Plus d'articles»)، ومجموعات المحتوى صارت `FR_CONTENT_CLUSTERS` بعناوين فرنسية. أُلغيت يتامة 26 مقالًا فرنسيًا.

**3) FAQ كامل + مخطط `FAQPage` لستة مقالات تركية**
أُضيفت 6 مدخلات `"tr__<slug>"` في `src/lib/blog-extra.ts` (تركية أصلية: `<h2>Sıkça Sorulan Sorular</h2>` + 4 أسئلة/أجوبة ظاهرة + قسم أدوات ذات صلة). المقالات: `how-to-calculate-mortgage`, `how-to-create-strong-passwords-guide-2026`, `pdf-to-word-converter-free-guide-2026`, `protect-your-privacy-online-2026`, `simple-vs-compound-interest`, `youtube-thumbnail-downloader-guide`. تغطية FAQ للمدونة صارت **42/42** في `tr`.

**4) ربط أداتين عربيتين يتيمتين من الصفحة الرئيسية**
أُضيفت `lorem-ipsum` و`signature-maker` إلى `ToolGrid.tsx` (شبكة الأدوات بالصفحة الرئيسية).

## قبل / بعد (زحف حي)

| المؤشر | قبل | بعد |
|---|---|---|
| صفحات يتيمة (بلا رابط داخلي وارد) | **23** | **0** |
| روابط مقالات `/en/blog/*` في فهرس المدونة الفرنسي | 26 | **0** |
| مقالات مدونة تركية بلا `FAQPage` | 6 | **0** |
| صفحات `non-200` (زحف) | 6 | 3 (كلها عابرة، تعود 200) |
| أخطاء JSON-LD | 0 | 0 |
| `adsbygoogle` / `pagead2` | 0 | 0 |

## أدلة التحقق الحية (curl على adwatak.cloud)

- `non-200` المتبقية عابرة: `/tr/tools/bmi-calculator`, `/tr/tools/loan-calculator`, `/tr/tools/paraphrasing-tool` → **200** عند إعادة الطلب.
- مسار التنقّل: `/fr/tools/bmi-calculator` → `/fr` + `/fr/category/calculators` · `/id/tools/qr-generator` → `/id` + `/id/category/dev` · `/tr/...` → `/tr/...` · `/tools/bmi-calculator` → `/` + `/category/daily` · `/en/...` → `/en/...`.
- فهرس المدونة الفرنسي: 33 رابط `/fr/blog/*` و**0** رابط `/en/blog/*`، و«Plus d'articles» / «À propos du blog Adawatak» ظاهرة.
- المقالات التركية الستة: `FAQPage` موجود + 4 أسئلة `<h3>…?</h3>` ظاهرة في DOM لكل مقال.
- الصفحة الرئيسية: روابط `/tools/lorem-ipsum` و`/tools/signature-maker` موجودة.
- سلامة meta: canonical مطابق ذاتيًا وhreflang (6 بدائل) على عيّنة ar/en/tr/id/fr، وH1 واحد لكل صفحة.
- صفحات `about/contact` (5 لغات): 580–1047 كلمة، canonical سليم — لا انحدار.

## ما لم يُغيَّر عن قصد (الجولة 3)
- منطق `src/proxy.ts` لم يُمَس. سكربت Google Analytics وموضع تعليق AdSense في `src/app/layout.tsx` لم يُمَسّا.
- الشريحة `lorem-ipsum` تظهر بعنوان «مولد Lorem Ipsum (إنجليزي)» لتمييزها عن «مولد النص العربي».
- لم تُضَف أي تقييمات/أرقام مُلفّقة.

## قائمة الجولة القادمة (Backlog)
1. **رابط الأداتين الجديدتين في بقية اللغات** (`/en|/tr|/id|/fr/tools/lorem-ipsum|signature-maker`) وربطهما من الفئات الصحيحة لا من «daily» فقط.
2. **إثراء فئتي `ar` الرقيقتين** (`/category/converters`, `/category/generators`) إلى 500+ كلمة.
3. **عمق المحتوى التركي** (وسيط 628 كلمة مقابل 830+ لبقية اللغات) على مستوى القالب ثم slug-specifically.
4. مراجعة ادعاء الوصف الفرنسي «sans publicité» في القالب مقابل مسار AdSense.
5. تصحيح `scripts/roadmap-state.json` (`ats-resume-checker` مُعلَّم `done:false` وهو حيّ ويعمل).

## إجراءات بشرية مطلوبة
- **AdSense**: متابعة طلب المراجعة من اللوحة (لا كود) — كما في قائمة الجولة 2.
- لا شيء آخر يتطلب تدخلًا يدويًا.

## سجل النشر
- `dpl_DQYvx79LWWfyNU1YA9DnqEva2sF4` → READY (صفحة FR + TR FAQ + أدوات AR)
- `dpl_8x2L7WmXyxSXDTTSxa2JLPG5bm9k` → READY (إصلاح Breadcrumb الشامل) — `productionUrl: https://adwatak.cloud`

---

## الجولة الرابعة — B3: تعميق المحتوى التركي لأضعف 8 صفحات

النطاق: 8 صفحات أدوات تركية فقط، بلا مساس بالـ widget أو الـ imports أو `metadata`/canonical/hreflang، وبلا `src/proxy.ts` أو AdSense.

### قبل/بعد (قياس حي: تجريد `<script>` ثم قصّ `<body>` ثم عدّ الكلمات)
| slug | قبل | بعد |
|---|---:|---:|
| ai-essay-writer | 401 | 670 |
| pdf-merger | 409 | 648 |
| ideal-weight | 440 | 633 |
| bio-generator | 447 | 613 |
| temperature-converter | 460 | 651 |
| css-minifier | 463 | 632 |
| pixel-converter | 464 | 638 |
| social-character-counter | 465 | 619 |

**الوسيط التركي لهذه الصفحات الثماني: 638 كلمة** (الحد الأدنى 613 — لا صفحة تحت 600). أُضيف لكل صفحة 150–250 كلمة نثر تركي أصلي إلى مصفوفة النصوص، مع 2–3 أسئلة شائعة جديدة ظاهرة في DOM.

### إصلاحان عرَضيان في نفس الملفات
- `temperature-converter`: كان المصدر يحتوي كتلة يتيمة `seoContent=[...]` تُطبَع كنص حرفي داخل الصفحة (مؤكَّد من HTML الحيّ) — أُزيلت ووُسّعت المصفوفة الفعلية المستخدمة في `SEOContent`.
- `css-minifier`: 7 أسئلة FAQ كانت بالإنجليزية على صفحة تركية — تُرجمت إلى التركية مع الإجابات.
- `ai-essay-writer`: كان يدّعي «لا يُرسَل أي شيء إلى الخادم» وهو غير صحيح (يستدعي `/api/ai-essay-writer`) — صُحّح الادعاء ليكون أمينًا. `pdf-merger` و`bio-generator` و`temperature-converter` و`css-minifier` و`pixel-converter` و`social-character-counter` تُعالَج فعلاً في المتصفح، فبقي ادعاء الخصوصية عليها.

### بوابات التحقق
```bash
cd /home/ops123/adwatak
npx tsc --noEmit          # EXIT=0
npx next build            # EXIT=0
python3 scripts/vdeploy.py --skip-build   # "تم النشر ✅"
```

### أمر القياس الحي (أعاد الأرقام أعلاه)
```python
# يجرد <script>/<style> ويقطع <body> ثم يعدّ الكلمات و H1 و FAQPage لكل صفحة من الثماني
urllib.request.urlopen("https://adwatak.cloud/tr/tools/<slug>?cb=<ts>")
```
النتيجة: كل الصفحات الثماني **200**، **H1 واحد**، **FAQPage موجود**، و**600+ كلمة** لكل منها.

### سجل نشر B3
- `dpl_J3EsbsVa7f1nwty5CTroZjhQdGXB` → READY — `productionUrl: https://adwatak.cloud`
- دفعة المتابعة (رفع pdf-merger / temperature-converter / css-minifier فوق 600) → READY كذلك، وأعيد القياس الحي فطابقت الأرقام أعلاه.

---

## الجولة الرابعة — إصلاح نثر السيو (C)

بعد إزالة مصفوفات `seoContent` المتسرّبة (commit `4674015`) ظهرت عيبتان كانتا مخفيتين خلف النص المتسرّب: (أ) نثر سيو إنجليزي على صفحات `id`/`fr`، (ب) إحصاءات مُختلقة لا أساس لها. أُصلحتا وأُثبتتا حيًّا. **الكوميت الأساس `ff35fb8`** (5 كوميتات: واحدة لكل 3–4 ملفات).

### الوظيفة (أ) — ترجمة نثر سيو إنجليزي إلى لغة الصفحة (10 ملفات)
| الملف | المصفوفة | العمل |
|---|---|---|
| `id/tools/date-duration/Client.tsx` | `seo` (5) | تُرجمت للإنكليزية الأصلية → إندونيسية + أسقِطت الإحصاءات (تداخل مع ب) |
| `id/tools/encryption-tool/Client.tsx` | `seo` (5) | إنجليزي → إندونيسي |
| `id/tools/grammar-checker/Client.tsx` | `seoContent` (5) | إنجليزي → إندونيسي |
| `id/tools/image-resizer/Client.tsx` | `seoContent` (5) | إنجليزي → إندونيسي |
| `id/tools/paraphrasing-tool/Client.tsx` | `seoContent` (5) | إنجليزي → إندونيسي |
| `id/tools/percentage-calculator/Client.tsx` | `seo` (5) | إنجليزي → إندونيسي (الأمثلة الرقمية الرياضية بقيت) |
| `id/tools/temperature-converter/Client.tsx` | `seo` (2) | إنجليزي → إندونيسي |
| `fr/tools/encryption-tool/Client.tsx` | `seo` (2) | إنجليزي → فرنسي |
| `fr/tools/percentage-calculator/Client.tsx` | `seo` (2) | إنجليزي → فرنسي |
| `fr/tools/temperature-converter/Client.tsx` | `seo` (2) | إنجليزي → فرنسي |

البنية حُفظت (مصفوفة واحدة، نفس عدد السلاسل). لم تُلمَس أي كتلة `metadata`/canonical/hreflang.

### الوظيفة (ب) — إزالة الإحصائيات المُختلقة (9 ملفات)
| الملف | المُزال |
|---|---|
| `en/tools/ai-content-detector` | `up to 90%` / `90% accuracy` («Texts over 500 words achieve…») → «Longer texts give the model more signal» |
| `en/tools/background-remover` | `30% more` («sale 30% more») → «A clean white background is the standard for product listings…» |
| `en/tools/calorie-calculator` | `80% of the time` + `30% more` (في FAQ: «eat 20-30% more») → صياغة وصفيّة بلا نسبة |
| `en/tools/compound-interest` | `3% more` («Monthly compounding adds ~3% more») → «More frequent compounding produces a slightly higher final balance» |
| `en/tools/date-duration` | `over 25%` / `over 90%` / `up to 50%` / `over 85%` (و`100% accuracy` و«30 دقيقة أسبوعيًا» غير قابلة للتحقّق) |
| `en/tools/typing-test` | `70% accuracy` («80 WPM at 70% accuracy = 56 effective WPM») |
| `en/tools/word-counter` | `68% more` («average 68% more organic traffic») |
| `id/tools/date-duration` | نفس الأربعة، مع الترجمة إلى الإندونيسية |
| `fr/tools/typing-test` | `70% accuracy` (كانت السلسلة إنجليزية في صفحة فرنسية → تُرجمت للفرنسية ونُزعت النسبة) |

بقيت الأرقام الحقيقية: ثوابت الصيغ، أمثلة التمرين الرياضية المضبوطة، عوامل النشاط، وما شابه. لا توجد نسبة أداء/دقّة/تحسّن مجهولة المصدر في أي من الصفحات التسع.

### بوابات التحقق
```bash
cd /home/ops123/adwatak
npx tsc --noEmit                            # EXIT=0
npx next build                              # EXIT=0
python3 scripts/vdeploy.py --skip-build     # "تم النشر ✅"
```

### إثبات حي (curl) — الـ11 سلسلة المحرّمة على الصفحات التسع
بعد تجريد `<script>` وقطع `<body>`، فحص الـHTML الكامل:
```
'90% accuracy': 0    'up to 90%': 0     '30% more': 0
'80% of the time': 0 '3% more': 0       'over 25%': 0
'over 90%': 0        'over 85%': 0      'up to 50%': 0
'70% accuracy': 0    '68% more': 0
```
وجميع الجمل الإنجليزية القديمة على صفحات `id`/`fr` العشر: `old_en=none`، وفحص كاشف الإنجليزية الصارم على صفحات `id` السبع = **0 جملة إنجليزية**.

### الجرد الحي: رمز الحالة + H1 + FAQPage + عدد الكلمات
| الصفحة | code | H1 | FAQPage | كلمات |
|---|---|---|---|---|
| `/id/tools/date-duration` | 200 | 1 | ✓ | 809 |
| `/id/tools/encryption-tool` | 200 | 1 | ✓ | 877 |
| `/id/tools/grammar-checker` | 200 | 1 | ✓ | 602 |
| `/id/tools/image-resizer` | 200 | 1 | ✓ | 554 |
| `/id/tools/paraphrasing-tool` | 200 | 1 | ✓ | 606 |
| `/id/tools/percentage-calculator` | 200 | 1 | ✓ | 778 |
| `/id/tools/temperature-converter` | 200 | 1 | ✓ | 577 |
| `/fr/tools/encryption-tool` | 200 | 1 | ✓ | 639 |
| `/fr/tools/percentage-calculator` | 200 | 1 | ✓ | 700 |
| `/fr/tools/temperature-converter` | 200 | 1 | ✓ | 545 |
| `/en/tools/ai-content-detector` | 200 | 1 | ✓ | 754 |
| `/en/tools/background-remover` | 200 | 1 | ✓ | 587 |
| `/en/tools/calorie-calculator` | 200 | 1 | ✓ | 958 |
| `/en/tools/compound-interest` | 200 | 1 | ✓ | 930 |
| `/en/tools/date-duration` | 200 | 1 | ✓ | 815 |
| `/en/tools/typing-test` | 200 | 1 | ✓ | 748 |
| `/en/tools/word-counter` | 200 | 1 | ✓ | 905 |
| `/fr/tools/typing-test` | 200 | 1 | ✓ | 917 |

لا صفحة نزلت تحت 400 كلمة (الأدنى 545). `src/proxy.ts` لم يُلمَس، ولم يُعَد أي كود AdSense.

### سجل النشر
- `dpl_Hccqd2HQn4SAdeYZmeCJsZu92bdX` → READY — `productionUrl: https://adwatak.cloud` (رسالة CLI: «تم النشر ✅»)

---

# الجولة الرابعة — تدقيق ما بعد إصلاح التسريب (مسح كامل 738 صفحة)

بعد إصلاح مصفوفات `seoContent` المزروعة جوه الـJSX (35 صفحة)، ظهرت عيوب كانت مخفية وراء النص المزروع.

## ما اكتُشف وأُصلح

**1) نثر سيو إنجليزي على صفحات غير إنجليزية — 10 ملفات** (`id` 7 + `fr` 3). أُعيد كتابته بلغة الصفحة.
أخطرها `id/tools/date-duration` وكان المصفوفة إنجليزية بالكامل.

**2) إحصائيات مُختلقة في نثر السيو — 9 ملفات.** ادعاءات دقة/تحسين لا يقف خلفها قياس:
`ai-content-detector` «90% accuracy» · `background-remover` «30% more» · `word-counter` «68% more»
· `date-duration` «over 25% / up to 50% / over 90% / over 85%» · `typing-test` «70% accuracy»
· `compound-interest` «3% more» · `calorie-calculator` «80% of the time» — أُزيلت مع إبقاء الجوهر الفعلي.
**لم تُمَس** الأرقام الحقيقية: حدود الاستقطاع النظامية (40%)، نسب الضريبة (15/5/14/10%)، معاملات التحويل،
والأمثلة الحسابية (80 كلمة/دقيقة × 70% = 56). وتنبيهات «لا توجد أداة دقيقة 100%» بقيت كما هي.

**3) ادعاء دقة مُختلق ثانٍ — 13 ملفًا في 5 لغات:** «85% accuracy / دقة تتجاوز 85% / dépassant 85 % /
%85 üzerinde / melebihi 85%» في `ai-content-detector` و`grammar-checker` و`plagiarism-checker` — أُزيل.

**4) ادعاء دقة مُختلق ثالث:** `food-calorie-analyzer` «80-90% / 80 à 90 % / %80-90» في ar/en/fr/id/tr — أُزيل.

**5) تمرير لغة خاطئة للمكونات المشتركة — 19 ملفًا، 42 وسمًا.** صفحات `tr/id/fr` كانت تمرّر
`lang="en"` إلى `FAQSection` و`SEOContent` و`RelatedTools` و`ShareButtons` و`Breadcrumb`، فتُرسم
عناوين هذه المكونات بالإنجليزية على صفحات غير إنجليزية. صُحّحت إلى لغة الصفحة.

**6) بلوك نص واجهة إنجليزي ظاهر للمستخدم** في `fr` و`id` لـ`ai-content-detector` («💡 Tip: Paste complete
text…») — تُرجم.

## التحقق الحي النهائي (70 صفحة × 5 لغات)
- الروابط المحظورة (17 نمطًا) = **0** على غير الصفحات الإنجليزية
- `seoContent=` ظاهر كنص = **0** في الـ738 صفحة
- صفحات تحت 400 كلمة = **0**
- `tsc` نظيف · `next build` 772 صفحة · منشور: `Aliased https://adwatak.cloud`

## الكوميتات
`4674015` (إصلاح التسريب) · `b74a61c` (85%) · `4694e4a` (اللغة + الادعاءات المتبقية)

---

# الجولة الخامسة — توسيع 54 صفحة رقيقة إلى 600+ كلمة

قياس حي على 738 صفحة (قبل الجولة) أظهر **54 صفحة محتوى تحت 500 كلمة** — لا 10 كما قُدّر سابقًا:
38 صفحة أداة (أدوات/تصنيفات بلغات مختلفة) + 16 صفحة تصنيف. العشر صفحات القانونية
(privacy/terms في 5 لغات) مستثناة عن قصد: نص قانوني مختصر بطبيعته وليس بند ترتيب.

## التقسيم
- **المحتوى:** 11 دفعة على `opencode` بالموديل المجاني `opencode/deepseek-v4.1-flash-free`
  (كل دفعة 5 صفحات، نجحت من أول محاولة). صفر تكلفة موديل مدفوع.
- **الجراحة الحتمية والتحقق:** سكربتات بوابات (ترفض الكتابة عند أي عيب) + `tsc` + `next build`
  + نشر + زحف حي.

## الملفات
- `src/app/lib/tool-seo/extra2.ts` (جديد، 660 سطرًا) — أقسام H2 عميقة لـ38 (أداة × لغة)،
  **10,855 كلمة**. يُدمج في السجل الرئيسي بعد `extra` عبر `index.ts`.
- 16 صفحة تصنيف — بلوك نثر أصلي مدسوس قبل صندوق الأسئلة الشائعة (معاد استخدام نمط التنسيق
  الموجود في كل صفحة تلقائيًا)، **5,244 كلمة**.

## البوابات التي طُبِّقت قبل الكتابة
| البوابة | النتيجة |
|---|---|
| كل مفتاح موجود في مخرجات الدفعة | 54/54 |
| ≥200 كلمة جديدة لكل صفحة | 54/54 |
| نص إنجليزي على صفحة غير إنجليزية (كاشف عالي الدقة + حارس `ord>127`) | 0 |
| إحصائيات مُختلقة (`up to N%`, `N% faster`, `N% accuracy`, `jusqu'à N%`, `hingga N%`) | 0 |
| HTML / ماركداون / سطر جديد داخل النص | 0 |
| H2 مكرر أو مطابق لعنوان موجود على الصفحة الحية | 0 |
| `npx tsc --noEmit` | نظيف |
| `npx next build` | نجاح |

عيب أُمسك في البوابة: أول حقن للتصنيفات كتب `style={ ... }` بجوار واحد بدل `style={{ ... }}`
→ كسر الـJSX. أُعيدت الملفات من git، صُحّحت الأقواس، وأُعيد الحقن ثم `tsc` نظيف.

## النتيجة (قياس حي على النطاق بعد النشر)
**54/54 صفحة بين 690 و832 كلمة** (الوسيط 768) — صفر صفحة تحت 600. **+16,099 كلمة**.

## تدقيق كامل بعد الجولة (738 صفحة)
| البند | قبل | بعد |
|---|---|---|
| غير 200 | 0 | **0** |
| canonical غلط / `noindex` | 0 | **0** |
| عناوين >60 حرف | 0 | **0** |
| أوصاف ميتا <120 حرف | 0 | **0** |
| hreflang ناقص | 0 | **0** |
| أخطاء H1 | 0 | **0** |
| أخطاء JSON-LD | 0 | **0** |
| `aggregateRating` مزيّف | 0 | **0** |
| صفحات **تفقد** أكثر من 30 كلمة | — | **0** (لا تراجع) |
| صفحات تحت 400 كلمة | 11 | **10** (كلها privacy/terms قانونية) |
| صفحات تحت 600 كلمة | 147 | **93** |

ملاحظة دقّة: أول زحف سجّل 5 صفحات بحالة 0 (انقطاع اتصال بسبب 10 عمال متوازيين على Vercel
بعد النشر مباشرة). أُعيد تدقيقها فرديًا: كلها **200** وبكلمات سليمة — العيب كان في الزحف لا في الموقع.

## الكوميتات
`e0194a5` (دفعة التوسيع) — 19 ملفًا، +810 سطرًا.
النشر: `Aliased https://adwatak.cloud`

---

# الجولة السادسة — opencode يقود العمل بالكامل (83 صفحة) + بقية الموقع

طلب المستخدم: «خلي opencode يعمل كل الشغل، انت مراقب فقط بتقولي هو وصل لايه».
فالتنفيذ كله على opencode بالموديلات المجانية، والدور كان مراقبة + إعادة هيكلة العامل عند التعطل
+ تحقق مستقل بالأرقام.

## الحجم الفعلي
قياس حي بعد الجولة الخامسة أظهر **83 صفحة محتوى تحت 600 كلمة** (69 أداة + 11 تصنيف + 2 مقال تركي
+ صفحة اتصال تركي) — قُسّمت 14 دفعة.

## ما نفّذه opencode
- **13 كوميت** + كوميت جزئي: الدفعات 1–10 (60 صفحة) ثم 8 دفعات فرعية للـ23 الباقية.
- بنى `src/app/lib/tool-seo/extra3.ts` وربطه في `index.ts` (نفس نمط `extra2`).
- بلوكات نثر داخل 11 صفحة تصنيف + `blog-extra.ts` للمقالين التركيين + صفحة الاتصال التركية.
- **نفّذ `tsc` و `next build` و `vdeploy` و curl تحقق بنفسه** في كل مرحلة.

## العقبات التي واجهت التشغيل (وصفها بالدقة)
1. **`deepseek-v4.1-flash-free` مات تمامًا.** أُثبت باختبار حاسم: `Reply with exactly: PONG`
   لم يُرجع ولا حرف في 120 ثانية (والموديل نفسه شغّل الجولة السابقة كلها). التشخيص: انقطاع مزوّد،
   لا تعقيد مهمة.
2. **تعليق على `epoll_wait`**: 24 دقيقة بلا أي مخرج. أُعيد تشغيل العامل.
3. **باقي الموديلات المجانية تتناوب على التعطل** (`longcat`, `glm-5.3`, `mimo`, `space-bunny`) —
   اختبار PONG أثبت أن `nemotron-3-ultra-free` و `beam-free` فقط كانا يستجيبان.
4. الحل البنيوي: **مشرف v3** يشمل
   (أ) **بوابة صحة قبل الاستخدام** — لا يُرسل شغلًا لموديل لم يُثبت أنه يرد الآن؛
   (ب) **كاشف تعليق 210 ثانية** (بمقارنة حجم اللوج) بدل انتظار 12 دقيقة؛
   (ج) **تدوير 8 موديلات مجانية** + backoff 4 دقائق عند موت الطبقة المجانية كلها؛
   (د) **دفعات أصغر (3 صفحات)** وإبقاء الشغل الجزئي السليم (لا يُمسح).

الأثر المقيس: بعد البوابة الصحية، 6 دفعات فرعية متتالية نجحت في ~21 دقيقة على موديل واحد، في مقابل
فشل 4 محاولات متتالية قبلها.

## التحقق المستقل (زحف خاص، متصفح + urllib، بعيدًا عن شهادة opencode)
opencode أفاد بـ 81/83. القياس المستقل على نفس الصفحتين اللتين شكّ فيهما (بعد انتشار الـalias):
`/en/tools/image-to-pdf` = **719** ثابتة (4 مرات × وكيلين)، `/tr/tools/gold-calculator` = **752** ثابتة.
السبب: قاسهما على نسخة قديمة قبل انتشار الـalias. النتيجة الحقيقية **83/83**.

**83/83 صفحة فوق 600 كلمة** — الحد الأدنى 675، الوسيط 748، الأقصى 1143.
إجمالي كلمات الصفحات الثلاث والثمانين: 46,179 → **64,988** (+18,809).

## تدقيق الموقع كله بعد الجولة (738 صفحة)

| البند | الجولة 5 | الجولة 6 |
|---|---|---|
| غير 200 | 0 | **0** |
| `noindex` | 0 | **0** |
| canonical غلط | 0 | **0** |
| عناوين >60 حرف | 0 | **0** |
| أوصاف ميتا <120 حرف | 0 | **0** |
| hreflang ناقص | 0 | **0** |
| أخطاء H1 | 0 | **0** |
| أخطاء JSON-LD | 0 | **0** |
| `aggregateRating` مزيّف | 0 | **0** |
| صفحات **<600 كلمة** | 93 | **10** |
| صفحات **<400 كلمة** | 10 | **10** |
| صفحات محتوى **<600** (غير قانونية) | 83 | **0** |

العشرة الباقية تحت 600 هي حصرًا `privacy`/`terms` في اللغات الخمس — نص قانوني مختصر بطبيعته.
إجمالي كلمات الموقع: 883,553 → **908,582**.

**ملاحظتان بالدقة، بلا تجميل:**
- أول زحف سجّل 5 صفحات بحالة 0 (انقطاع اتصال بفعل 10 عمال متوازيين بعد النشر مباشرة). أُعيد تدقيقها
  فرديًا: كلها 200 وبمحتوى سليم. العيب في الزحف لا في الموقع.
- `/tools/qibla-direction`: **1 من 3 طلبات يتعلّق ~90 ثانية** (مع 200 و1506 كلمة في الطلبين الآخرين).
  سجلتها كعيب استجابة متقطعة على راوت واحد، منفصل عن المحتوى. الرقم الوحيد الذي «تراجع» (1591→1506)
  هو هذه الصفحة، والفرق فرق قياس بين زحفين لا محتوى مفقود.
- المشرف ساب تعديلين على الورق لصفحتين قاسهما خطأً على نسخة قديمة؛ أُلغيَ التعديلان ليبقى الريبو مطابقًا
  للإنتاج تمامًا.

## الكوميتات
`99495d5` `7de98e1` `f6e001d` `a4fd588` `34c4f75` `a892b93` `96dd898` `678b45b` `5168016` `4f8af4a`
`f216917` `888b2ca` `5ba1a67` `b944a31` `d7d728a` `714c9b5` `50fb91f` `3400f2e` `75be2ae` `ad51a33`
النشر: `Aliased https://adwatak.cloud`
