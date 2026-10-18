import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "أدوات النصوص — الكلمات والأحرف", description: "أدوات النصوص والكتابة: عد الكلمات وتحويل حالة الأحرف والأرقام إلى كلمات ونص عربي تجريبي وتنظيف النصوص ومقارنتها وكشف الاستلال والتدقيق النحوي وإعادة الصياغة.", alternates: { canonical: "https://adwatak.cloud/category/text", languages: categoryAlternates("text") } };
const tools = [
  { title: "عداد الكلمات والحروف", icon: "📝", href: "/tools/word-counter", desc: "عداد الكلمات والحروف والجمل" },
  { title: "تحويل حالة النص", icon: "🔤", href: "/tools/text-case", desc: "أحرف كبيرة أو صغيرة أو عنوان" },
  { title: "تحويل الأرقام لحروف", icon: "🔢", href: "/tools/number-to-words", desc: "الأرقام إلى كلمات عربية" },
  { title: "مولد النص العربي", icon: "📃", href: "/tools/arabic-lorem", desc: "نص عربي للتصميم والمشاريع" },
  { title: "تنظيف النص", icon: "🧹", href: "/tools/text-cleaner", desc: "إزالة المسافات والروابط والعلامات" },
  { title: "مقارنة النصوص", icon: "⚖️", href: "/tools/text-compare", desc: "قارن بين نصين واكتشف الفروقات" },
];
export default function TextCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "أدوات النصوص والكتابة", "item": "https://adwatak.cloud/category/text" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "أدوات النصوص والكتابة",
    numberOfItems: 6,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "عداد الكلمات والحروف",
              "url": "https://adwatak.cloud/tools/word-counter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "تحويل حالة النص",
              "url": "https://adwatak.cloud/tools/text-case"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "تحويل الأرقام لحروف",
              "url": "https://adwatak.cloud/tools/number-to-words"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "مولد النص العربي",
              "url": "https://adwatak.cloud/tools/arabic-lorem"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "تنظيف النص",
              "url": "https://adwatak.cloud/tools/text-cleaner"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "مقارنة النصوص",
              "url": "https://adwatak.cloud/tools/text-compare"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كيف يعمل عداد الكلمات وحروف اللغة العربية في أدوات النصوص؟",
        acceptedAnswer: { "@type": "Answer", text: "يعدّ الأداة الكلمات مفصولة بمسافات والأحرف مع المسافات وبدونها، ويعرض عدد الجمل والفقرات ووقت القراءة بمعدل 200 كلمة/دقيقة. حدّ الإدخال عادةً 100,000 حرف، ويُحسب النص العربي بمسافاته الفعلية دون معالجة خاصة للتشكيل." },
      },
      {
        "@type": "Question",
        name: "ما الفرق بين أدوات تحويل حالة الأحرف في النصوص الإنجليزية؟",
        acceptedAnswer: { "@type": "Answer", text: "UPPERCASE يحوّل كل الحروف كبيرة، lowercase كلها صغيرة، Title Case يبدأ كل كلمة بحرف كبير، Sentence case يبدأ الجمل فقط. أدوات مثل camelCase وsnake_case وkebab-case مفيدة للمبرمجين في تسمية المتغيرات والملفات، وتُطبّق فوراً على النص الملصق." },
      },
      {
        "@type": "Question",
        name: "كيف يعمل محوّل الأرقام إلى كلمات عربية؟",
        acceptedAnswer: { "@type": "Answer", text: "يحوّل الأرقام إلى صيغتها المكتوبة بالعربية مثل 1250 إلى ألف ومئتان وخمسون، مع دعم المذكر والمؤنث والفواصل العشرية. الحد الأقصى عادةً أرقام حتى التريليونات، ويُستخدم في الشيكات والمستندات الرسمية لتفادي التلاعب الرقمي." },
      },
      {
        "@type": "Question",
        name: "ما مدى دقة أدوات كشف المحتوى المولّد بالذكاء الاصطناعي والاستلال؟",
        acceptedAnswer: { "@type": "Answer", text: "كاشفات AI تعطي نسبة احتمالية وليست حكماً قاطعاً، وقد تخطئ في النصوص القصيرة أو المحرّرة بشرياً. مدقّق الاستلال المجاني يقارن النص بقواعد بيانات محدودة، لذا استخدم النتائج كمؤشر أولي وراجع الاقتباسات يدوياً قبل الاعتماد عليها أكاديمياً." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">أدوات النصوص والكتابة</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}><a href="/" style={{ color: "#2563eb" }}>الرئيسية</a><span>›</span><span style={{ color: "#64748b" }}>أدوات نصية</span></nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>📝 أدوات النصوص والكتابة</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>أدوات نصية متنوعة للكتّاب والطلاب ومتخصصي SEO. عداد الكلمات والحروف يدعم العربية والإنجليزية، تحويل حالة النص، تحويل الأرقام لكلمات عربية، مولد النص العربي، تنظيف النص، ومقارنة نصين.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((t) => (<a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}><div style={{ display: "flex", gap: "14px" }}><span style={{ fontSize: "2rem" }}>{t.icon}</span><div><h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3><p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p></div></div></a>))}
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}><a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a></div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"اختيار أداة النص حسب المهمة"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"قبل فتح أي أداة نصية، حدد ما تريد معرفته بالضبط. عداد الكلمات والحروف يقيس الحجم ويفيد لمعرفة طول مقال أو تغريدة أو وصف متجر. وتنظيف النص يزيل المسافات المكررة والأسطر الزائدة والروابط وبعض العلامات قبل النشر أو قبل تمرير النص إلى أداة أخرى. ومقارنة النصوص تكشف الفروقات بين نسختين من مستند أو بين مسودة ونسخة معدلة. وتحويل حالة النص يبدل بين الأحرف الكبيرة والصغيرة وحالة العنوان في النصوص اللاتينية. اختر الأداة حسب المخرج الذي تحتاجه فعلا، ولا تجمع بين أداتين إلا إذا كان لكل منهما هدف واضح ومختلف."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"أما تحويل الأرقام لحروف فيخدم الشيكات والعقود والفواتير حين يلزم تكرار المبلغ كتابة بجانب الأرقام، ومولد النص العربي يعطي فقرات أولية للتصميم أو للعرض التجريبي وليس نصا نهائيا جاهزا للنشر. وإذا كان هدفك عدد الكلمات فابدأ بالعداد، وإن كان هدفك نصا نظيفا فابدأ بأداة التنظيف، ثم استخدم المقارنة للتأكد من أن التنظيف لم يحذف شيئا مهما أو لم يدمج كلمتين لا يجب دمجهما."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"تفاصيل تؤثر في دقة النتائج"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"اللغة العربية تجعل العد والتنظيف أدق مما يبدو. التشكيل والتطويل لا يمثلان كلمات مستقلة، وعلامات الترقيم قد تلتصق بالكلمة فتحسب معها، والأرقام قد تعد كلمات أو لا تعد حسب الأداة. وفي المقارنة يغير الفراغ الإضافي والسطر الجديد النتيجة حتى لو كان المعنى واحدا، لذلك نظف النصين بالطريقة نفسها قبل المقارنة حتى لا تظهر فروقات وهمية لا أصل لها في المعنى ولا في الصياغة."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"وتحويل حالة النص مصمم للأحرف اللاتينية، ولا يغير شكل الحروف العربية لأنه لا يوجد فيها نظير مباشر لحالة العنوان أو الأحرف الكبيرة. وفي تحويل الأرقام إلى كلمات تختلف صيغة العدد مع المعدود: واحد وواحدة، والمثنى، وجمع للثلاثة إلى العشرة، ثم تركيب الأعداد فوق العشرة والمئات والآلاف. راجع الناتج يدويا خصوصا في المبالغ والسنوات والتواريخ، فالمولد النصي لا يعرف السياق ولا يطبق قواعد العدد والنحو كاملة على السياق."}</p>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة</h2>
        {[
          { q: "كيف يعمل عداد الكلمات وحروف اللغة العربية في أدوات النصوص؟", a: "يعدّ الأداة الكلمات مفصولة بمسافات والأحرف مع المسافات وبدونها، ويعرض عدد الجمل والفقرات ووقت القراءة بمعدل 200 كلمة/دقيقة. حدّ الإدخال عادةً 100,000 حرف، ويُحسب النص العربي بمسافاته الفعلية دون معالجة خاصة للتشكيل." },
          { q: "ما الفرق بين أدوات تحويل حالة الأحرف في النصوص الإنجليزية؟", a: "UPPERCASE يحوّل كل الحروف كبيرة، lowercase كلها صغيرة، Title Case يبدأ كل كلمة بحرف كبير، Sentence case يبدأ الجمل فقط. أدوات مثل camelCase وsnake_case وkebab-case مفيدة للمبرمجين في تسمية المتغيرات والملفات، وتُطبّق فوراً على النص الملصق." },
          { q: "كيف يعمل محوّل الأرقام إلى كلمات عربية؟", a: "يحوّل الأرقام إلى صيغتها المكتوبة بالعربية مثل 1250 إلى ألف ومئتان وخمسون، مع دعم المذكر والمؤنث والفواصل العشرية. الحد الأقصى عادةً أرقام حتى التريليونات، ويُستخدم في الشيكات والمستندات الرسمية لتفادي التلاعب الرقمي." },
          { q: "ما مدى دقة أدوات كشف المحتوى المولّد بالذكاء الاصطناعي والاستلال؟", a: "كاشفات AI تعطي نسبة احتمالية وليست حكماً قاطعاً، وقد تخطئ في النصوص القصيرة أو المحرّرة بشرياً. مدقّق الاستلال المجاني يقارن النص بقواعد بيانات محدودة، لذا استخدم النتائج كمؤشر أولي وراجع الاقتباسات يدوياً قبل الاعتماد عليها أكاديمياً." },
        ].map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">أدوات النصوص والكتابة المجانية</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">حسّن كتابتك العربية والإنجليزية عبر Word Counter لعدّ الكلمات والحروف، وText Case Converter لتغيير حالة الأحرف، وNumbers to Words لتحويل الأرقام إلى كلمات، وArabic Lorem Ipsum لتوليد نص تجريبي عربي مناسب للتصميم. أدوات خفيفة تعمل فوراً على المتصفح.</p>
        <p className="text-sm text-gray-600 leading-relaxed">نظّف وقارن وراجع نصوصك: Text Cleaner يزيل المسافات والرموز الزائدة، وText Compare يبرز الفروق بين نسختين، وPlagiarism Checker يكشف التشابه، وGrammar Checker يصحح الأخطاء، وParaphrasing Tool يعيد الصياغة. مناسبة للطلاب والكتّاب والمحررين.</p>
      </div>

    </div>
  );
}
