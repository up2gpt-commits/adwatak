import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "محوّلات التاريخ والعملات والوحدات", description: "محولات الملفات والوحدات: دمج PDF وتحويل الصور إلى PDF وتحويل الوحدات والألوان والتاريخ الهجري والميلادي والعملات والبكسل والحرارة والمناطق الزمنية.", alternates: { canonical: "https://adwatak.cloud/category/converters", languages: categoryAlternates("converters") } };

const tools = [
  { title: "دمج ملفات PDF", icon: "📎", href: "/tools/pdf-merger", desc: "ادمج عدة ملفات PDF في ملف واحد مرتب" },
  { title: "صورة إلى PDF", icon: "🖼️", href: "/tools/image-to-pdf", desc: "حوّل صور JPG وPNG إلى ملف PDF واحد" },
  { title: "تحويل الوحدات", icon: "📐", href: "/tools/unit-converter", desc: "الطول والوزن والحجم والمساحة والسرعة" },
  { title: "تحويل الألوان", icon: "🎨", href: "/tools/color-converter", desc: "HEX ↔ RGB ↔ HSL مع معاينة فورية" },
  { title: "محول التاريخ الهجري", icon: "🌙", href: "/tools/hijri-converter", desc: "تحويل بين التاريخ الهجري والميلادي" },
  { title: "محول العملات", icon: "💱", href: "/tools/currency-converter", desc: "أسعار صرف العملات العربية والأجنبية" },
  { title: "محول درجة الحرارة", icon: "🌡️", href: "/tools/temperature-converter", desc: "مئوية وفهرنهايت وكلفن" },
  { title: "محول البكسل", icon: "🖥️", href: "/tools/pixel-converter", desc: "تحويل أبعاد الشاشات بين px وrem وcm" },
  { title: "محول المناطق الزمنية", icon: "🕐", href: "/tools/timezone-converter", desc: "فرق التوقيت بين المدن والعواصم" },
];

const faqs = [
  { q: "هل ملفاتي آمنة عند استخدام المحولات؟", a: "نعم، جميع المعالجة تتم داخل متصفحك ولا تُرفع الملفات إلى أي خادم. حتى دمج ملفات PDF وتحويل الصور يتم محليًا، فتبقى بياناتك على جهازك دون نسخ خارجي." },
  { q: "ما وحدات القياس المدعومة؟", a: "أكثر من 10 أنواع: الطول (متر، سنتيمتر، قدم، ميل)، والوزن (كيلوجرام، رطل، أونصة)، والحجم، ودرجة الحرارة، والسرعة، والمساحة، والضغط، والطاقة، والوقت، وزوايا الميل." },
  { q: "هل أحتاج إلى تثبيت برنامج لتحويل الملفات؟", a: "لا تحتاج إلى أي تثبيت. المحولات تعمل في المتصفح على الجوال والتابلت والكمبيوتر، ولا تحتاج إلى إنشاء حساب أو تسجيل دخول." },
  { q: "هل التحويل من الهجري إلى الميلادي دقيق؟", a: "يعتمد المحول على التقويم الهجري الحسابي المستخدم في التواريخ الرسمية، وقد يختلف يومًا واحدًا في بعض الأشهر بسبب اختلاف بداية الشهر بين الدول. للحالات الشرعية كالزكاة والصيام ارجع إلى التقويم المحلي." },
  { q: "كيف أحدد الوحدة المناسبة للتحويل؟", a: "اختر نوع التحويل أولًا (طول، وزن، حرارة…) ثم اكتب القيمة وحدد الوحدة المصدر والوحدة الهدف. تظهر النتيجة فورًا مع معادلة التحويل المستخدمة كي تتحقق منها بنفسك." },
];

export default function ConvertersCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "محولات الملفات والوحدات", "item": "https://adwatak.cloud/category/converters" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "محولات الملفات والوحدات",
    numberOfItems: tools.length,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: "https://adwatak.cloud" + t.href,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">محولات الملفات والوحدات</span>
      </nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>🔄 محولات الملفات والوحدات</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>مجموعة محولات مجانية تغنيك عن البرامج المدفوعة: ادمج ملفات PDF، وحوّل الصور إلى PDF، وبدّل بين وحدات القياس والألوان والتواريخ الهجرية والميلادية والعملات ودرجات الحرارة والمناطق الزمنية. كل المحولات تعمل داخل المتصفح، بلا تسجيل ولا رفع لملفاتك إلى خادم خارجي.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "40px" }}>
        {tools.map((t) => (
          <a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: "14px" }}>
              <span style={{ fontSize: "2rem" }}>{t.icon}</span>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">ماذا تحوّل هذه المجموعة؟</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          تجمع هذه الفئة ثلاثة أنواع من التحويلات التي يحتاجها المستخدم العربي في عمله اليومي. النوع الأول تحويل الملفات: دمج عدة ملفات PDF في مستند واحد مرتب، أو تحويل صور من الجوال إلى ملف PDF جاهز للإرسال والطباعة، وهي عمليات يطلبها الطلاب في تسليم الأبحاث والموظفون في تجهيز المستندات.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          النوع الثاني تحويل وحدات القياس: الطول والوزن والمساحة والحجم والسرعة ودرجة الحرارة والضغط والطاقة. وحدات مثل القدم والبوصة والرطل ما زالت مستخدمة في العقارات والمقاولات والوصفات الطبية، فيحتاج المستخدم إلى تحويل سريع ودقيق دون البحث عن معادلة أو إجراء حساب يدوي.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          النوع الثالث التحويلات المعلوماتية: أكواد الألوان بين HEX وRGB وHSL للمصممين ومطوري الويب، والتاريخ الهجري مقابل الميلادي للمناسبات الرسمية والدينية، وأسعار العملات للمسافرين والتجار، وفروق التوقيت لجدولة الاجتماعات بين المدن.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">كيف تعمل المحولات داخل المتصفح؟</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          معظم هذه الأدوات لا تحتاج إلى إرسال بياناتك إلى أي مكان. دمج ملفات PDF وتحويل الصور وقراءة الأبعاد تتم بواسطة واجهات المتصفح الحديثة، أي أن الملف يبقى على جهازك من لحظة اختياره حتى تنزيل الناتج. هذا مهم عمليًا: مستند يحتوي على بيانات شخصية أو عقد أو صورة هوية لا يُحمّل إلى خادم، فلا يوجد نسخة منه عند طرف ثالث.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          المحولات الحسابية مثل الوحدات والحرارة والوقت بدورها تعمل بمعادلات ثابتة منشورة، وتظهر النتيجة لحظيًا مع إمكانية نسخها. المحولات التي تعتمد على بيانات متغيّرة — سعر الصرف مثلًا — تحتاج اتصالًا بالإنترنت لتحديث السعر، وتذكر لك وقت آخر تحديث كي تعرف حداثة الرقم قبل الاعتماد عليه.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">متى تحتاج محوّل ملفات أو وحدات؟</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          تحتاج محوّل الملفات عندما تصلك عدة مستندات PDF وتريد إرسالها كملف واحد، أو عندما تكون صور المستندات متناثرة في هاتفك وتريد تجميعها في PDF قابل للطباعة. وتحتاج محوّل الوحدات عند قراءة مخطط عقاري بوحدات إنجليزية، أو وصفة أجنبية بالرطل والأونصة، أو تقرير طبي بدرجة فهرنهايت.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          وتحتاج محوّل التاريخ الهجري عند كتابة عقد أو خطاب رسمي بتاريخ هجري، أو عند التحقق من موعد مناسبة دينية. أما محوّل العملات فيفيدك قبل السفر لحساب ما ستحتاجه فعليًا، ومحوّل المناطق الزمنية يحميك من جدولة اجتماع في ساعة خاطئة بين الرياض ولندن أو القاهرة ونيويورك.
        </p>
      </div>

      <div style={{ background: "white", borderRadius: "16px", padding: "24px", border: "1px solid #e2e8f0", marginTop: "24px" }}>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "16px" }}>أسئلة شائعة</h2>
        {faqs.map((faq, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
            <div style={{ padding: "14px 16px", background: "#f8fafc", fontWeight: 600, fontSize: "0.9rem", color: "#374151" }}>{faq.q}</div>
            <div style={{ padding: "14px 16px", fontSize: "0.875rem", color: "#4b5563", lineHeight: 1.8, background: "white" }}>{faq.a}</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", margin: "32px 0" }}><a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a></div>
    </div>
  );
}
