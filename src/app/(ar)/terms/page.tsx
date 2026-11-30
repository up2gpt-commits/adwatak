export const metadata = {
  title: "شروط الخدمة — قواعد استخدام المنصة",
  description:
    "شروط استخدام واضحة لموقع أدواتك: ما تقدمه الأدوات، ما هو مسموح وممنوع، ملكية المحتوى الذي ترفعه، حدود المسؤولية في الأدوات المالية والصحية والإسلامية وأدوات الذكاء الاصطناعي.",
  alternates: {
    canonical: "https://adwatak.cloud/terms",
    languages: {
      "ar": "https://adwatak.cloud/terms",
      "en": "https://adwatak.cloud/en/terms",
      "x-default": "https://adwatak.cloud/en/terms"
    },
  },
};

export default function TermsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "شروط الخدمة", "item": "https://adwatak.cloud/terms" },
    ],
  };
  return (
    <div style={{ maxWidth: "760px", margin: "0 auto" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">شروط الخدمة</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div style={{ background: "white", borderRadius: "16px", padding: "40px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>شروط الخدمة</h1>
        <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginBottom: "24px" }}>آخر تحديث: نوفمبر 2026</p>
        <div style={{ fontSize: "0.95rem", color: "#4b5563", lineHeight: 2 }}>
          <p style={{ marginBottom: "14px" }}>
            هذه الصفحة تشرح القواعد التي تحكم استخدامك لمنصة <strong>أدواتك</strong> (adwatak.cloud).
            اقرأها قبل استخدام أي أداة؛ فاستخدامك للموقع يعني موافقتك عليها. كتبناها بلغة مباشرة
            لأن الغرض منها أن تكون مفهومة، لا أن تكون حاجزًا قانونيًا.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>١. قبول الشروط</h2>
          <p style={{ marginBottom: "14px" }}>
            باستخدامك الموقع أو أي أداة فيه، فإنك توافق على هذه الشروط وسياسة{" "}
            <a href="/privacy" style={{ color: "#2563eb", textDecoration: "underline" }}>الخصوصية</a>.
            إذا لم توافق على أي بند، فالأفضل ألا تستخدم الموقع. هذه الشروط تُطبَّق على كل زائر،
            بغض النظر عن كونه يستخدم الأدوات أم يقرأ المقالات فقط.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٢. وصف الخدمة</h2>
          <p style={{ marginBottom: "14px" }}>
            أدواتك مجموعة أدوات مجانية تعمل في المتصفح دون تسجيل: أدوات نصوص، تحويل ملفات، حاسبات
            مالية وصحية، أدوات إسلامية (مواقيت الصلاة، القبلة، التسبيح)، أدوات صور وفيديو، وقسم
            مقالات تعليمية. الخدمة تُقدَّم «كما هي»، وقد نضيف أدوات أو نعدّلها أو نوقف أداة معينة
            في أي وقت دون إشعار مسبق. لا نضمن استمرار أي أداة أو بقاء واجهتها كما هي.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٣. الاستخدام المسموح</h2>
          <p style={{ marginBottom: "14px" }}>
            يمكنك استخدام الأدوات لأغراض شخصية أو مهنية أو تعليمية، ولعدد غير محدود من المرات،
            دون مقابل. يُسمح لك بمشاركة روابط الصفحات مع الآخرين، وطباعة النتائج أو حفظها
            للاستخدام الشخصي.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٤. الاستخدام الممنوع</h2>
          <p style={{ marginBottom: "14px" }}>
            يُمنع تحديدًا: محاولة تعطيل الموقع أو إغراقه بطلبات آلية، تجاوز حدود الاستخدام أو
            الحماية التقنية للخدمات المدفوعة، استخدام الأدوات لمعالجة محتوى غير قانوني أو منتهك
            لحقوق الآخرين، بيع الخدمة أو إعادة توزيعها كمنتج مستقل، نسخ محتوى المقالات وإعادة نشره
            دون إذن، أو استخدام الأدوات لإنتاج محتوى مضلل يُنسب إلى أشخاص حقيقيين.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٥. المحتوى الذي ترفعه</h2>
          <p style={{ marginBottom: "14px" }}>
            الملفات والصور والمستندات التي تفتحها داخل الأدوات تبقى ملكك، وتبقى على جهازك في معظم
            الأدوات. أنت المسؤول عن امتلاك الحق في معالجة هذا المحتوى، وعن عدم احتوائه على بيانات
            شخصية لأشخاص آخرين دون موافقتهم. لا نطالب بأي حق على محتواك، ولا نعيد استخدامه.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٦. الأدوات المالية والصحية</h2>
          <p style={{ marginBottom: "14px" }}>
            حاسبات القروض والادخار والزكاة والميراث والوزن الصحي وغيرها أدوات تعليمية تقديرية.
            نتائجها لا تُعد استشارة مالية أو طبية أو قانونية، وقد تختلف عن الواقع بسبب أرقام لم
            تُدخلها (رسوم، ضرائب، حالة صحية خاصة). القرارات المالية أو العلاجية يجب أن تُبنى على
            استشارة مختص مؤهل، لا على نتيجة أداة.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٧. الأدوات الإسلامية</h2>
          <p style={{ marginBottom: "14px" }}>
            مواقيت الصلاة تُحسب فلكيًا حسب الموقع الجغرافي والطريقة الحسابية المختارة، وقد تختلف
            بدقائق قليلة عن مسجد حيّك أو عن تقويم هيئة أخرى. اتجاه القبلة يعتمد على البوصلة أو
            الإحداثيات، ودقته محدودة بدقة جهازك ووجود معادن قريبة. تحقّق من النتيجة محليًا عند
            الأهمية. التسبيح والأدعية محتوى مساعد لا يغني عن المصدر الشرعي.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٨. أدوات الذكاء الاصطناعي</h2>
          <p style={{ marginBottom: "14px" }}>
            أدوات إعادة الصياغة والتلخيص والتوليد تعمل بنماذج لغوية، وقد تنتج جملًا خاطئة أو
            غير دقيقة أو متحيزة. لا تعتمد على مخرجاتها في قرار يخص عقودًا أو تشخيصًا أو فتوى دون
            مراجعة بشرية. قد نحدّ عدد الطلبات لتجنب إساءة الاستخدام، وقد تتوقف الخدمة مؤقتًا عند
            الضغط العالي.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>٩. الملكية الفكرية</h2>
          <p style={{ marginBottom: "14px" }}>
            اسم الموقع وتصميمه وشيفرته ومقالاته ملك لأدواتك، ومحمية كحقوق مؤلف. يمكنك استخدام
            النتائج التي تُنتجها الأدوات بحرية، لكن لا يجوز نسخ قوالب الموقع أو محتواه لإعادة نشره
            في موقع آخر أو استخدامه في تدريب نماذج دون إذن كتابي.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>١٠. الإعلانات والروابط الخارجية</h2>
          <p style={{ marginBottom: "14px" }}>
            يعتمد الموقع على إعلانات لتغطية تكاليفه. قد تظهر روابط لمواقع خارجية، ولا نتحكم في
            محتواها أو سياساتها ولا نتحمل مسؤولية عنها. تعامل مع أي موقع خارجي وفق شروطه الخاصة.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>١١. حدود المسؤولية</h2>
          <p style={{ marginBottom: "14px" }}>
            نقدّم الخدمة «كما هي» دون ضمانات صريحة أو ضمنية بشأن الدقة أو الملاءمة لغرض معين أو
            خلوّها من الانقطاع. في حدود ما يسمح به القانون، لا نتحمل مسؤولية أي خسارة مباشرة أو
            غير مباشرة ناتجة عن استخدام النتائج أو تعذّر استخدام الموقع، بما في ذلك فقدان ملفاتك:
            احتفظ دائمًا بنسخة أصلية قبل أي تحويل أو ضغط.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>١٢. إنهاء الاستخدام</h2>
          <p style={{ marginBottom: "14px" }}>
            يمكننا تقييد الوصول إلى الموقع من جهة معينة إذا رصدنا إساءة استخدام آلية أو محاولة
            تعطيل. وبما أنه لا توجد حسابات، فلا يوجد ما يُحذف عند إنهاء الاستخدام.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>١٣. تعديل الشروط</h2>
          <p style={{ marginBottom: "14px" }}>
            قد نحدّث هذه الشروط عند إضافة أدوات أو تغيير طريقة التشغيل. نعدّل تاريخ «آخر تحديث»
            أعلى الصفحة، ويُعد استمرارك في الاستخدام بعد التعديل موافقة على النسخة الجديدة.
          </p>

          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0f172a", margin: "28px 0 12px" }}>١٤. التواصل</h2>
          <p>
            لأي استفسار عن هذه الشروط، راسلنا عبر صفحة{" "}
            <a href="/contact" style={{ color: "#2563eb", textDecoration: "underline" }}>اتصل بنا</a>
            {" "}أو على{" "}
            <a href="mailto:contact@adwatak.cloud" style={{ color: "#2563eb", textDecoration: "underline" }}>contact@adwatak.cloud</a>.
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}>
        <a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة للرئيسية</a>
      </div>
    </div>
  );
}
