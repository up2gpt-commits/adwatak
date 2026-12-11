# TASK — GSC: رفع نسبة الفهرسة على adwatak.cloud

المصدر: تقرير Page indexing في Search Console (adwatak.cloud) — 508 URL معروفة، 215 مفهرتة، 293 مستبعدة.
كل الأرقام والروابط تحت متحققة بـ curl على اللايف بتاريخ 2026-12-09.

## الحقائق المقاسة (لا تعيد استنتاجها)
- إجمالي 508 | مفهرت 215 | غير مفهرت 293:
  - Discovered – currently not indexed: 133 (كلها `/blog/*`)
  - Crawled – currently not indexed: 81 (أغلبها نسخ لغات `/en`, `/fr`, `/id` + ملفات `/_next/static/media/*.woff2`)
  - Page with redirect: 59 (صفحات `tr/fr/id` القديمة — 301 سليم، تخرج لوحدها)
  - Not found (404): 9 (معظمها اتعالج → 308 → 200)
  - Blocked by robots.txt: 6 (`/og/` مقصود) | Redirect error: 3 | canonical: 1 | duplicate: 1
- `/tools/image` = **404 حقيقي** (الأداة على `/tools/image-compressor` = 200).
- `robots.ts` الحالي يسمح بكل `/_next/` — فجوجل بيزحف الخطوط كأنها صفحات.
- السايت ماب فيه 355 URL (ar + en فقط، بدون locales القديمة).

## المطلوب (بالترتيب، كل بند لازم يتحقق بنفسه قبل ما ينتقل)
1. **`src/app/robots.ts`**: أضف `"/_next/static/media/"` للـ`disallow` مع إبقاء `/api/`, `/admin`, `/s/`, `/og/`. **ممنوع** حجب `/_next/static/chunks|css` — ده بيكسر الرندر عند جوجل.
2. **`next.config.ts` `redirects()`**: أضف `{ source: "/tools/image", destination: "/tools/image-compressor", permanent: true }` في قسم "GSC 404 cleanup". متلمسش أي rule موجود (فيه تعليقات تحذّر من hijacking روابط عربية صحيحة).
3. **مراجعة سريعة للـ404 المتبقية**: نفّذ
   `for u in /tools/image /en/tools/seo /en/blog/bmi-calculator-complete-guide /en/blog/zakat-gold-jewelry-guide-2026 /blog/islamic-inheritance-distribution-guide; do curl -s -o /dev/null -w "$u %{http_code} -> %{redirect_url}\n" https://adwatak.cloud$u; done`
   المتوقع بعد النشر: كلهم 308/301 في **هوب واحد** ينتهي بـ200. أي سلسلة بهوبين = تراجع.
4. **شبكة اللينكات الداخلية (سبب الـ133)**: كل صفحة أداة `/tools/<slug>` لازم يكون فيها بلوك "مقالات ذات صلة" فيه **2–3 لينكات** لمقالات `/blog` حقيقية 200. ابدأ بأعلى 10 أدوات زيارة. ممنوع لينكات لمقالات غير موجودة — تحقق بـ curl لكل slug قبل إضافته.
5. **لا تلمس** `src/proxy.ts` ولا أي هاندل/راوت موجود (قاعدة المشروع في AGENTS.md).

## Definition of Done
- `curl -s https://adwatak.cloud/robots.txt` فيه `Disallow: /_next/static/media/` وباقي القواعد زي ما هي.
- `curl -o /dev/null -w "%{http_code} %{redirect_url}" https://adwatak.cloud/tools/image` → 308 → `https://adwatak.cloud/tools/image-compressor` → 200 في هوب واحد.
- كل الـ5 URLs في البند 3 تنتهي 200.
- كل صفحات الأدوات العشرة المعدّلة فيها ≥2 لينكات blog، وكل لينك بيرجع 200 (تحقق آلي).
- build + deploy ناجح، و`https://adwatak.cloud/` = 200 بعد النشر.
- تقرير نهائي: ماذا تغيّر (ملفات/سطور)، نتيجة كل أمر تحقق، وأي بند متعمّلش وليه.

## ملاحظات تنفيذية
- النشر: Cloudflare Workers عبر OpenNext (`opennextjs-cloudflare build` ثم `wrangler deploy --config wrangler.prod.jsonc`)، التوكن من `C:\Users\SO__W\Desktop\cloudflare.env`. `deploy:cf`/`vdeploy` قديمين — متستخدمهمش.
- إعادة الفهرسة في GSC يدوية (مش من الكود): بعد النشر اطلب Validate Fix على 404 + Submit sitemap تاني.
