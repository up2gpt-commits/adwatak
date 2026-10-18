import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "أدوات يومية — PDF والصور والحاسبة", description: "أدوات يومية مفيدة: حاسبة BMI ومؤقت وإيقاف تشغيل صوت البعوض وإزالة الصمت من الفيديو وعد أحرف السوشيال وحساب السعرات وتحليل الطعام وحساب التبويض.", alternates: { canonical: "https://adwatak.cloud/category/daily", languages: categoryAlternates("daily") } };
const tools = [
  { title: "حاسبة BMI", icon: "⚖️", href: "/tools/bmi-calculator", desc: "مؤشر كتلة الجسم — وزنك المثالي" },
  { title: "ساعة إيقاف + مؤقت", icon: "⏱️", href: "/tools/stopwatch", desc: "ساعة إيقاف مع لفات ومؤقت تنازلي" },
  { title: "طارد الناموس بالترددات", icon: "🦟", href: "/tools/mosquito-repellent", desc: "تردد 15,000 هرتز لطرد البعوض" },
  { title: "مزيل الصمت من الصوت", icon: "🔇", href: "/tools/silence-remover", desc: "احذف الصمت من البودكاست والمقابلات" },
  { title: "مزيل الصمت من الفيديو", icon: "🎬", href: "/tools/video-silence-remover", desc: "احذف فترات الصمت من الفيديو — MP4 بجودة عالية" },
  { title: "عداد حروف السوشيال", icon: "📱", href: "/tools/social-character-counter", desc: "Twitter, Instagram, TikTok والمزيد" },
  { title: "حاسبة السعرات", icon: "🔥", href: "/tools/calorie-calculator", desc: "السعرات الحرارية اليومية" },
  { title: "محلل السعرات بالصور", icon: "📸", href: "/tools/food-calorie-analyzer", desc: "تحليل السعرات من صورة الطعام" },
  { title: "حاسبة الإباضة", icon: "💡", href: "/tools/ovulation-calculator", desc: "احسب أيام الإباضة ونافذة الخصوبة" },
  { title: "حاسبة الحمل", icon: "🤰", href: "/tools/pregnancy-calculator", desc: "احسب موعد الولادة وأسبوع الحمل" },
  { title: "تحويل Word إلى PDF", icon: "📄", href: "/tools/word-to-pdf", desc: "تحويل ملفات Word إلى PDF" },
  { title: "تحويل PDF إلى صور", icon: "🖼️", href: "/tools/pdf-to-jpg", desc: "تحويل صفحات PDF إلى صور JPG/PNG" },
  { title: "مباريات اليوم", icon: "⚽", href: "/tools/today-matches", desc: "مواعيد مباريات اليوم ونتائجها المباشرة" },
];
export default function DailyCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "أدوات يومية مفيدة", "item": "https://adwatak.cloud/category/daily" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "أدوات يومية مفيدة",
    numberOfItems: 12,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "حاسبة BMI",
              "url": "https://adwatak.cloud/tools/bmi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "ساعة إيقاف + مؤقت",
              "url": "https://adwatak.cloud/tools/stopwatch"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "طارد الناموس بالترددات",
              "url": "https://adwatak.cloud/tools/mosquito-repellent"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "مزيل الصمت من الصوت",
              "url": "https://adwatak.cloud/tools/silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "مزيل الصمت من الفيديو",
              "url": "https://adwatak.cloud/tools/video-silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "عداد حروف السوشيال",
              "url": "https://adwatak.cloud/tools/social-character-counter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "حاسبة السعرات",
              "url": "https://adwatak.cloud/tools/calorie-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "محلل السعرات بالصور",
              "url": "https://adwatak.cloud/tools/food-calorie-analyzer"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "حاسبة الإباضة",
              "url": "https://adwatak.cloud/tools/ovulation-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "حاسبة الحمل",
              "url": "https://adwatak.cloud/tools/pregnancy-calculator"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "تحويل Word إلى PDF",
              "url": "https://adwatak.cloud/tools/word-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "تحويل PDF إلى صور",
              "url": "https://adwatak.cloud/tools/pdf-to-jpg"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "هل أدوات PDF والصور على الموقع مجانية وما حدود الاستخدام؟",
        acceptedAnswer: { "@type": "Answer", text: "نعم، جميع أدوات PDF والصور مجانية دون تسجيل. الحد الأقصى لحجم الملف عادة 20 ميغابايت، وتُعالج الملفات على الخادم وتُحذف تلقائياً بعد ساعة. تحويل Word إلى PDF يحافظ على التنسيق والخطوط العربية." },
      },
      {
        "@type": "Question",
        name: "كيف تُحسب حاسبة BMI وهل تصلح للرياضيين؟",
        acceptedAnswer: { "@type": "Answer", text: "تُحسب بقسمة الوزن بالكيلوغرام على مربع الطول بالمتر (BMI = kg/m²). التصنيف: أقل من 18.5 نقص، 18.5-24.9 طبيعي، 25-29.9 زيادة، 30+ سمنة. لا تصلح للرياضيين ذوي الكتلة العضلية العالية لأنها لا تفرّق بين العضل والدهون." },
      },
      {
        "@type": "Question",
        name: "كيف تعمل أداة إزالة الصمت من الفيديو وما صيغ الملفات المدعومة؟",
        acceptedAnswer: { "@type": "Answer", text: "تكشف الأداة المقاطع الصامتة عبر تحليل مستوى الصوت وتقصّها تلقائياً مع الحفاظ على التزامن. تدعم MP4 وMOV وMP3 وWAV حتى 500 ميغابايت. يمكن ضبط عتبة الصمت والمدة الدنيا قبل القص للحصول على نتيجة دقيقة." },
      },
      {
        "@type": "Question",
        name: "هل حاسبة الإباضة والحمل دقيقة وكيف تُحسب؟",
        acceptedAnswer: { "@type": "Answer", text: "تعتمد حاسبة الإباضة على قاعدة اليوم 14 قبل الدورة التالية، فإذا كانت دورتك 28 يوماً تكون الإباضة حول اليوم 14. حاسبة الحمل تضيف 280 يوماً (40 أسبوعاً) لآخر دورة. النتائج تقديرية وتتفاوت مع الدورات غير المنتظمة، فاستشر طبيبك للتأكيد." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">أدوات يومية مفيدة</span>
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
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}><a href="/" style={{ color: "#2563eb" }}>الرئيسية</a><span>›</span><span style={{ color: "#64748b" }}>يومية</span></nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>🌟 أدوات يومية مفيدة</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>أدوات يومية بسيطة ومفيدة. حاسبة مؤشر كتلة الجسم BMI لمعرفة وزنك المثالي، ساعة إيقاف مع لفات ومؤقت تنازلي للرياضة والطبخ، وعداد حروف مخصص لمنصات التواصل الاجتماعي.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((t) => (<a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}><div style={{ display: "flex", gap: "14px" }}><span style={{ fontSize: "2rem" }}>{t.icon}</span><div><h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3><p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p></div></div></a>))}
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}><a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a></div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"كيف تختار الأداة اليومية المناسبة"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"ابدأ بسؤال الاستخدام لا باسم الأداة. إذا كان الأمر يتعلق بجسمك، فحاسبة BMI تحتاج الوزن والطول فقط وتعطي رقما واحدا يصف العلاقة بينهما، وحاسبة السعرات تضيف العمر والجنس والنشاط لتحويل ذلك إلى احتياج يومي، ومحلل السعرات بالصور يقدّر الحصة من صورة طبق. أما حاسبة الإباضة فتعتمد على طول الدورة الشهرية، وحاسبة الحمل على أول يوم من آخر حيض لتحدد أسبوع الحمل والموعد المتوقع."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"وللملفات استخدم تحويل Word إلى PDF حين تريد مستندات ثابتة لا تتغير خطوطها عند الإرسال، وتحميل الصور من ملف PDF حين تحتاج صفحات كتاب كصور. ولإدارة الوقت اجمع بين ساعة الإيقاف والمؤقت: الأولى تقيس ما مضى وتسمح بتسجيل اللفات، والثاني ينبهك عند انتهاء مدة تحددها بنفسك. مزيلا الصمت من الصوت ومن الفيديو يحذفان الفترات الهادئة من تسجيل موجود، وعداد حروف السوشيال يفحص نصا قبل نشره، وطارد الناموس ينتج نغمة قريبة من 15,000 هرتز، ومباريات اليوم تعرض المواعيد وفق توقيتك المحلي."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"قراءة النتيجة وحدود كل أداة"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"مؤشر كتلة الجسم هو الوزن بالكيلوغرام مقسوما على مربع الطول بالمتر، لذلك لا يفرق بين العضل والدهن ولا يصلح وحده للرياضيين أو الأطفال أو الحوامل. حاسبة السعرات تحتاج مستوى نشاط صادقا لأن اختيار مستوى أعلى من الواقع يرفع الرقم بلا سبب، ومحلل الصور يبقى تقديرا لأن حجم الحصة وزيت الطهي والصوصات تغير النتيجة كثيرا. وحاسبة الإباضة تفترض دورة منتظمة، أما حاسبة الحمل فتحسب 280 يوما من آخر حيض وقد يعدل الطبيب الموعد حسب الحالة."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"في أدوات الملفات، تأكد من الخطوط والجداول قبل تحويل Word إلى PDF، لأن استبدال خط قد يغير ترتيب الأسطر ويلخبط التنسيق، واختر دقة مناسبة عند تحويل صفحات PDF إلى صور حتى لا تفقد التفاصيل عند التكبير. ومزيل الصمت يعتمد على عتبة ضوضاء تضبطها أنت، فقد يحذف نفسا هادئا أو يبقي ضجيج خلفية خفيفا، لذا راجع المقاطع المقتطعة. وعداد الحروف يختلف حكمه حسب المنصة، أما نتائج المباريات فتتأثر بفارق التوقيت وبالتأجيلات اللحظية."}</p>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة</h2>
        {[
          { q: "هل أدوات PDF والصور على الموقع مجانية وما حدود الاستخدام؟", a: "نعم، جميع أدوات PDF والصور مجانية دون تسجيل. الحد الأقصى لحجم الملف عادة 20 ميغابايت، وتُعالج الملفات على الخادم وتُحذف تلقائياً بعد ساعة. تحويل Word إلى PDF يحافظ على التنسيق والخطوط العربية." },
          { q: "كيف تُحسب حاسبة BMI وهل تصلح للرياضيين؟", a: "تُحسب بقسمة الوزن بالكيلوغرام على مربع الطول بالمتر (BMI = kg/m²). التصنيف: أقل من 18.5 نقص، 18.5-24.9 طبيعي، 25-29.9 زيادة، 30+ سمنة. لا تصلح للرياضيين ذوي الكتلة العضلية العالية لأنها لا تفرّق بين العضل والدهون." },
          { q: "كيف تعمل أداة إزالة الصمت من الفيديو وما صيغ الملفات المدعومة؟", a: "تكشف الأداة المقاطع الصامتة عبر تحليل مستوى الصوت وتقصّها تلقائياً مع الحفاظ على التزامن. تدعم MP4 وMOV وMP3 وWAV حتى 500 ميغابايت. يمكن ضبط عتبة الصمت والمدة الدنيا قبل القص للحصول على نتيجة دقيقة." },
          { q: "هل حاسبة الإباضة والحمل دقيقة وكيف تُحسب؟", a: "تعتمد حاسبة الإباضة على قاعدة اليوم 14 قبل الدورة التالية، فإذا كانت دورتك 28 يوماً تكون الإباضة حول اليوم 14. حاسبة الحمل تضيف 280 يوماً (40 أسبوعاً) لآخر دورة. النتائج تقديرية وتتفاوت مع الدورات غير المنتظمة، فاستشر طبيبك للتأكيد." },
        ].map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
