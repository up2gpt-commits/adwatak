# خطة تنفيذ SEO — adwatak.cloud
**التاريخ:** 2026-09-16 · **الأساس:** تقرير فرص الكلمات + زحف كامل لـ 733 صفحة (sitemap) + فحص hreflang متبادل
**المبدأ:** مفيش شورت كتس — كل تعديل يكون في المصدر (source of truth) ويتحقق منه على الموقع الحقيقي بعد النشر.

---

## 0. نتيجة الزحف الفعلي (733 صفحة — كلها 200)

| المحور | الحالة | العدد |
|---|---|---|
| صحة الصفحات | كل الأكواد 200 · صفر noindex · canonical سليم 100% · H1 واحد في كل صفحة · صفر أخطاء JSON-LD | ✅ |
| ألقاب قصيرة < 30 حرف | ألقاب الأدوات = الاسم فقط بلا أي كلمة مفتاحية | **338** |
| ألقاب > 60 حرف (تُقتطع في جوجل) | تحتاج ضغط | **198** |
| وصف > 160 حرف | يُقتطع | **140** |
| صفحات رقيقة < 400 كلمة | منها 159 صفحة أداة + 33 تصنيف | **218** |
| hreflang ناقص/غير متبادل | 134 مقال + 19 تصنيف + 1 أداة | **154** |
| FAQPage ناقص | 58 أداة + 105 مقال + تصنيفات/ثابتة | **223** |
| BreadcrumbList ناقص | 82 أداة + 223 مقال + 35 تصنيف | **365** |
| WebApplication ناقص | 284 (مقالات/تصنيفات/ثابتة — مش مشكلة بحد ذاتها) | — |
| **H2 بكلمات مفتاحية** | كل صفحات الأدوات (450) بنفس 3 عناوين عامة: «دليل الاستخدام / الأسئلة الشائعة / أدوات ذات صلة» | **0%** |

**الخلاصة:** الأساس التقني سليم تمامًا. المشكلة كلها في **المحتوى والألقاب وبُنية العناوين** — يعني فرص الترتيب موجودة والصفحات جاهزة تستقبلها.

---

## 1. المعمارية الحالية (source of truth)

- `src/app/lib/tool-metadata.ts` → `TOOLS_META` (اسم الأداة/الوصف) + `generateToolMetadata(slug, lang)` → **اللقب = الاسم فقط** + `generateToolSchemas` (WebApplication فقط).
- `src/app/components/SEOContent.tsx` → H2 عام واحد «📖 دليل الاستخدام» من `content: string[]` في كل `Client.tsx`.
- `src/app/components/FAQSection.tsx` → H2 عام «❓ الأسئلة الشائعة» + أكورديون. **الأجوبة تُرسم بـ `open === i &&` → غير موجودة في HTML خالص** (تعارض محتمل مع FAQPage schema).
- كل صفحة أداة: `<locale>/tools/<slug>/Client.tsx` (459 ملف) يستدعي `<SEOContent>` + `<FAQSection>` (430 ملف) + `<StructuredData data={faqSchema(faqs)} />` (373 ملف).
- المدونة: `src/lib/blog*.ts` + `src/lib/blog-alternates.ts` (hreflang).

## 2. الفكرة المحورية: محرّك محتوى مركزي واحد

بدل تعديل 450 ملف يدويًا (وهو ما يمنع أي تطور مستقبلي)، نبني مصدر مركزي واحد:

```
src/app/lib/tool-seo-content.ts
  export const TOOL_SEO: Record<slug, Partial<Record<"ar"|"en"|"tr"|"id"|"fr", {
      title?: string;            // لقب SEO بكلمة مفتاحية (≤ 60 حرف)
      description?: string;      // ميتا وصف (120–158 حرف)
      headings?: { h: string; p: string[] }[];  // H2 بكلمات مفتاحية + فقرات حقيقية
      faqs?: { question: string; answer: string }[]; // أسئلة مكتوبة كصيغة بحث
  }>>>
  export function getToolSeo(slug, lang): ToolSeoDeep | undefined
```

ويُستهلك من:
1. `generateToolMetadata` → اللقب والوصف (يشمل كل اللغات الخمس دفعة واحدة).
2. `SEOContent` → يرسم `headings` (يقرأ الـ slug من `usePathname()` → صفر تعديل في الـ 430 ملف).
3. `FAQSection` → يدمج `faqs` مع الأسئلة الأصلية ويصدر FAQPage واحد متوافق مع المحتوى المرئي.

→ أي أداة جديدة أو كلمة مفتاحية جديدة = إضافة واحدة في ملف واحد، تنتشر على 5 لغات.

---

## 3. المهام بالترتيب (كل مهمة بمعيار تحقق)

### المرحلة A — الأساس التقني (الحصاد السريع)
- **A1 — محتوى + hreflang**: إنشاء `src/app/lib/tool-seo-content.ts` (النوع + دالة القراءة + دوال دمج) وتوصيله بـ `SEOContent` و`FAQSection` و`generateToolMetadata`. التحقق: `npx tsc --noEmit` + بناء ناجح + صفحة حية بها H2 بكلمة مفتاحية.
- **A2 — إصلاح عرض الأجوبة**: `FAQSection` يرسم الأجوبة في الـ DOM دائمًا ويخفيها بـ CSS (بدل `open === i &&`). التحقق: `curl` الصفحة يظهر نص الجواب.
- **A3 — H2 عام → H2 بالكلمة المفتاحية**: عنوان قسم الأسئلة يصبح «الأسئلة الشائعة عن <اسم الأداة>» حسب اللغة.
- **A4 — BreadcrumbList** لكل صفحات الأدوات الناقصة (82) عبر `generateToolSchemas` + مسار التصنيف.
- **A5 — hreflang**: 154 صفحة ناقصة — تثبيت `x-default` في `/blog` و`/en/blog`, إضافة alternates لصفحات `/category/*` العربية (كانت صفر!)، وربط أزواج المدونة بسلاجات مختلفة بين AR/EN (مثال: `bmi-calculator-complete-guide` ↔ `bmi-calculator-guide-2026`) عبر خريطة أزواج صريحة في `blog-alternates.ts`. التحقق: `scripts/seo_hreflang_check.py` = صفر مشاكل.
- **A6 — الألقاب والأوصاف**: كل أداة تأخذ لقبًا بكلمة مفتاحية ووصفًا 120–158 حرفًا بكل لغة؛ حذف تكرار «Blog — Adwatak» ×4 و«Stopwatch ×2».

### المرحلة B — المحتوى (اللي هيجيب الترتيب)
- **B1 — الطبقة 1 (أعلى فرصة، 20 عنقود)**: prayer-times · gold-and-currency-prices · currency-converter · calorie-calculator · bmi-calculator · ideal-weight · qibla-direction · barcode-generator · zakat-calculator · inheritance-calculator · salary-calculator · vat-calculator · hijri-converter · umrah-calculator (حاسبة العمر) · pregnancy-calculator · ovulation-calculator · paraphrasing-tool · image-to-text · word-counter · qr-generator.
  لكل أداة: 4–6 أقسام H2 (كل قسم 70–140 كلمة) + 6–8 أسئلة بصيغة البحث الحقيقية + تغطية العبارات «غير موجودة في الصفحة» المذكورة في تقرير الفرص (وزارة الصحة · منصة إحسان · بيت الزكاة · وزارة العدل · أم القرى · جوجل · اون لاين · مجاني…).
- **B2 — الطبقة 2**: عنقود PDF/الصور (ضغط/دمج/تقسيم/تحويل) + أدوات الحِرف (loan, installment, ai-content-detector, video-silence-remover…) بنفس الصيغة لكن بمعركة ذيل طويل.
- **B3 — الطبقة 3**: باقي الـ 90 أداة (تغطية كاملة للـ 450 صفحة بدل 218 صفحة رقيقة).
- **B4 — الصفحات الرقيقة غير الأدوات**: 33 صفحة تصنيف + ثابتة (about/privacy/terms/contact ×5 لغات) تحصل على فقرات تعريفية.

### المرحلة C — النشر والتحقق
- **C1**: `npx tsc --noEmit` + `npx next build` (لا نشر بأخطاء).
- **C2**: نشر من شجرة العمل: `vercel deploy --prod --yes --token $(python3 -c "import json;print(json.load(open('$HOME/.vercel/auth.json'))['token'])")` (الـ git push مكسور — PAT 401).
- **C3**: `scripts/seo_verify_live.py` يعيد فحص الموقع الحيّ: H2 بالكلمات + FAQ في DOM + schema + ألقاب ≤ 60 + كلمة العدّ — لازم كل الأرقام تتحسن فعلًا.
- **C4**: تقديم sitemap في Google Search Console + Bing، ومتابعة الظهور أسبوعيًا.

### المرحلة D — خارج الصفحة والربط الداخلي
- ربط كل مقال مدونة بالأداة المقابلة + «مقالات ذات صلة» في صفحات الأدوات (يمنع الصفحات اليتيمة ويرسل إشارات دلالية).
- تحديث cron فحص SERP (`c0e5bc137e52`) لقياس الترتيب الفعلي أسبوعيًا بعد النشر.

---

## 4. معايير القبول النهائية (Definition of Done)
1. `seo_audit_full.py` على الموقع الحي: 0 لقب < 30 حرفًا، 0 لقب > 60، 0 وصف > 160، 0 صفحة أداة < 400 كلمة، 0 FAQPage ناقص في صفحات الأدوات، 0 BreadcrumbList ناقص في صفحات الأدوات.
2. `seo_hreflang_check.py`: 0 مشاكل (كل العناقيد متبادلة + x-default + روابط حية).
3. كل كلمة من عبارات «غير موجود في الصفحة» في تقرير الفرص → موجودة فعليًا في HTML الصفحة (تغطية 100%).
4. صفر أخطاء في Rich Results Test لنماذج: أداة، مقال، تصنيف.

## 5. المخاطر
- **محتوى مكرر/رقيق**: الحل = كتابة حقيقية مختلفة لكل أداة (لا قوالب متطابقة) — كل قسم يشرح الحالة الفعلية للأداة.
- **حشو الكلمات**: كل عبارة تُطبَّع داخل جملة مفيدة، لا قوائم.
- **FAQPage متعدد**: الأجوبة أصلًا موجودة في schema الـ Client؛ نضيف بلوك واحد للأسئلة العميقة فقط (كل الأسئلة مرئية في الـ DOM) بدل تعديل 373 ملفًا.
- **الترجمة للغات الأربع**: تُنفَّذ كطبقة ثانية بعد تثبيت العربية لتجنّب نشر محتوى ركيك.
