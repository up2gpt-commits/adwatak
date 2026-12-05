# تحليل الذهب اليومي — المرحلة الأولى

هذه حزمة جاهزة للنسخ داخل ريبو **adwatak.cloud** (Next.js 16 App Router + TypeScript + Tailwind).

**نطاق المرحلة دي فقط:**
- الصفحة العامة: `/analysis`
- صفحة تقرير بتاريخ: `/analysis/[date]`
- الأرشيف: `/analysis/archive`
- API contract + sample JSON
- مكونات وبيانات تجريبية

**غير موجود في المرحلة دي:** D1 / KV / R2 / Cron / FCM / تعديل تطبيق جرامك.

---

## 1. الملفات

```text
adwatak-analysis/
├─ API_CONTRACT.md
├─ README.md
├─ samples/
│  ├─ latest.json
│  ├─ date-2026-12-03.json
│  ├─ archive.json
│  └─ error-404.json
├─ public/
│  └─ og/
│     └─ adwatak-analysis.png
└─ src/
   └─ app/
      ├─ (ar)/
      │  └─ analysis/
      │     ├─ page.tsx
      │     ├─ [date]/
      │     │  └─ page.tsx
      │     └─ archive/
      │        └─ page.tsx
      └─ components/
         └─ analysis/
            ├─ types.ts
            ├─ config.ts
            ├─ format.ts
            ├─ sample-data.ts
            ├─ data.ts
            ├─ metadata.ts
            ├─ AnalysisJsonLd.tsx
            ├─ ui.tsx
            ├─ AnalysisShell.tsx
            ├─ AnalysisHero.tsx
            ├─ AnalysisSections.tsx
            ├─ AnalysisSidebar.tsx
            ├─ AnalysisExtras.tsx
            ├─ AnalysisArchiveCard.tsx
            └─ AnalysisReportView.tsx
```

---

## 2. التركيب

1. انسخ `src/app/(ar)/analysis` إلى نفس المسار في ريبو adwatak.cloud.
2. انسخ `src/app/components/analysis` إلى نفس المسار.
3. انسخ `public/og/adwatak-analysis.png` إلى `public/og/` (أو استبدله بصورة OG خاصة بك بنفس الاسم).
4. افتح `src/app/components/analysis/config.ts` وعدّل:
   - `APP_DOWNLOAD_URL`: رابط جرامك النهائي على Google Play.
   - `NEXT_PUBLIC_SITE_URL`: اختياري؛ الافتراضي `https://adwatak.cloud`.
   - `OG_IMAGE`: لو غيّرت اسم/مسار صورة OG.
5. تأكد أن Tailwind بيقرأ `src/**/*.{ts,tsx}` (في الغالب موجود بالفعل).
6. تأكد أن `@/*` alias يشير إلى `src/*` (الافتراضي في Next.js). لو alias مختلف، عدّل الاستيرادات.
7. لو الـroot layout مش بيحدد `lang="ar"` و`dir="rtl"`، الأفضل تضيفهم على `<html>` بتاع الموقع. الصفحة نفسها بتفرض `dir="rtl"` داخل `AnalysisShell` كحل احتياطي.

**مفيش أي npm dependency جديدة.** الحزمة تستخدم `next`, `next/link`, `next/navigation`, `next` metadata فقط.

---

## 3. التشغيل المحلي

```bash
npm run dev
```

ثم افتح:

- `http://localhost:3000/analysis`
- `http://localhost:3000/analysis/2026-12-04`
- `http://localhost:3000/analysis/archive`

> الصفحات بتستخدم بيانات تجريبية من `sample-data.ts`، فمش محتاجة D1/KV أو API في المرحلة دي.

---

## 4. ملاحظات Next.js 16

- `params` و`searchParams` في الصفحات متعاملين معاهم كـ`Promise`:
  - `const { date } = await params;`
  - `const { page } = await searchParams;`
- صفحة `[date]` فيها `generateStaticParams` للتواريخ التجريبية و`dynamicParams = false`. في phase 2 شيل `dynamicParams = false` لما تربطها بـD1/KV.
- الـSEO metadata بتتولد بـ`generateMetadata` لكل صفحة.
- الـJSON-LD بيستخدم `NewsArticle` + `BreadcrumbList`.

---

## 5. الهوية والتصميم

- أخضر أدواتك الداكن: `#0B3B2E`
- ذهبي: `#C9A24B`
- ذهبي فاتح: `#E9CB84`
- خلفية كريمي: `#F7F3EC`
- خط الصفحة: بيستخدم `var(--font-adwatak)` لو موجود، وإلا fallback إلى Alexandria / IBM Plex Sans Arabic / Segoe UI.

لو الموقع عنده خط عربي مخصص، عرّف المتغير `--font-adwatak` في الـlayout:

```css
:root {
  --font-adwatak: "Your Arabic Font", "Alexandria", "IBM Plex Sans Arabic", sans-serif;
}
```

---

## 6. البيانات

- `sample-data.ts`: 3 تقارير تجريبية كاملة.
- `data.ts`: adapter بسيط (`getLatestReport`, `getReportByDate`, `getArchivePage`, `getAdjacentReports`).
- في phase 2 استبدل bodies الدوال دي بـD1/KV أو `fetch` للـAPI، من غير ما تلمس المكونات.

---

## 7. SEO Checklist

- [x] `generateMetadata` لكل صفحة.
- [x] Canonical.
- [x] OpenGraph + Twitter.
- [x] JSON-LD `NewsArticle` + `BreadcrumbList`.
- [x] URLs ثابتة لكل تقرير.
- [x] Archive page.
- [ ] أضف `sitemap.ts` و`robots.ts` في phase 2 (محتاجين قراءة الأرشيف من D1).
- [ ] استبدل صورة OG بصورة نهائية لو عايز.

---

## 8. المرحلة التالية (خارج النطاق)

1. D1 schema + KV.
2. Cron triggers 14:30/15:30 UTC + فحص DST وأعياد NYSE.
3. DeepSeek call واحد + fallback.
4. API routes فعلية بنفس العقد.
5. FCM topic + deep link.
6. تعديل تطبيق جرامك: fetch-on-open + cache + إزالة التوليد المحلي.

---

## 9. مراجعة سريعة قبل النشر

- [ ] عدّل `APP_DOWNLOAD_URL`.
- [ ] راجع اسم/لوجو أدواتك في `AnalysisShell`.
- [ ] راجع صورة OG.
- [ ] شغّل `npm run lint` و`npm run build`.
- [ ] راجع الـcanonical على `/analysis` (مقصود يحوّل للتاريخ الثابت ` /analysis/YYYY-MM-DD`).
- [ ] راجع الـarchive pagination لو هتضيف تقارير أكتر من 8.
