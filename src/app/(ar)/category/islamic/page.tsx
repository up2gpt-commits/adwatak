import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = {
  title: "أدوات إسلامية — الصلاة والقبلة والزكاة",
  description: "الأدوات الإسلامية: حاسبة الميراث والزكاة وتحويل التاريخ الهجري وحساب العمر واتجاه القبلة وكاميرا القبلة ومواقيت الصلاة وعداد التسبيح وحاسبة العمرة.",
  alternates: { canonical: "https://adwatak.cloud/category/islamic", languages: categoryAlternates("islamic") },
};

const tools = [
  { title: "حاسبة الميراث الإسلامي", icon: "📜", href: "/tools/inheritance-calculator", desc: "احسب أنصبة الميراث حسب الشريعة" },
  { title: "حاسبة الزكاة", icon: "🕌", href: "/tools/zakat-calculator", desc: "زكاة المال والذهب والأسهم" },
  { title: "تحويل هجري ميلادي", icon: "📅", href: "/tools/hijri-converter", desc: "حوّل التاريخ بين الهجري والميلادي" },
  { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator", desc: "عمرك بالهجري والميلادي وأبراجك" },
  { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction", desc: "اعرف اتجاه القبلة من موقعك" },
  { title: "اتجاه القبلة بالكاميرا", icon: "📸", href: "/tools/qibla-camera", desc: "شوف اتجاه القبلة بالكاميرا — AR مباشر" },
  { title: "مواقيت الصلاة", icon: "🕐", href: "/tools/prayer-times", desc: "مواقيت الصلاة حسب موقعك الجغرافي" },
  { title: "المسبحة الإلكترونية", icon: "📿", href: "/tools/tasbeeh-counter", desc: "مسبحة إلكترونية للتسبيح والذكر" },
  { title: "حاسبة العمرة", icon: "🕋", href: "/tools/umrah-calculator", desc: "احسب تكاليف العمرة مع جدول المناسك" },
  { title: "حاسبة الفدية والكفارة", icon: "⚖️", href: "/tools/fidyah-kaffarah", desc: "احسب كفارة اليمين والجماع والظهار والفدية" },
];

export default function IslamicCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "الأدوات الإسلامية", "item": "https://adwatak.cloud/category/islamic" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "الأدوات الإسلامية",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "حاسبة الميراث الإسلامي",
              "url": "https://adwatak.cloud/tools/inheritance-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "حاسبة الزكاة",
              "url": "https://adwatak.cloud/tools/zakat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "تحويل هجري ميلادي",
              "url": "https://adwatak.cloud/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "حاسبة العمر",
              "url": "https://adwatak.cloud/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "اتجاه القبلة",
              "url": "https://adwatak.cloud/tools/qibla-direction"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "اتجاه القبلة بالكاميرا",
              "url": "https://adwatak.cloud/tools/qibla-camera"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "مواقيت الصلاة",
              "url": "https://adwatak.cloud/tools/prayer-times"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "المسبحة الإلكترونية",
              "url": "https://adwatak.cloud/tools/tasbeeh-counter"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "حاسبة العمرة",
              "url": "https://adwatak.cloud/tools/umrah-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "حاسبة الفدية والكفارة",
              "url": "https://adwatak.cloud/tools/fidyah-kaffarah"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كيف يُحسب الميراث في الإسلام؟",
        acceptedAnswer: { "@type": "Answer", text: "يُقسم حسب أنصبة محددة في سورة النساء. أصحاب الفروض يأخذون أنصبتهم أولاً، ثم يوزع الباقي على العصبات." },
      },
      {
        "@type": "Question",
        name: "ما نصاب الزكاة؟",
        acceptedAnswer: { "@type": "Answer", text: "85 جرام ذهب خالص أو 595 جرام فضة. إذا امتلكت هذا المقدار وحال عليه الحول (سنة هجرية)، تلزمك زكاة 2.5٪." },
      },
      {
        "@type": "Question",
        name: "متى بدأ التقويم الهجري؟",
        acceptedAnswer: { "@type": "Answer", text: "من هجرة النبي محمد ﷺ من مكة إلى المدينة عام 622 ميلادي." },
      },
      {
        "@type": "Question",
        name: "كيف أحدد اتجاه القبلة؟",
        acceptedAnswer: { "@type": "Answer", text: "استخدم أداة تحديد القبلة عبر السماح بالوصول لموقعك، أو اعرف أن القبلة تقريباً ناحية الجنوب الشرقي من شمال العالم." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">الأدوات الإسلامية</span>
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
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
        <a href="/" style={{ color: "#2563eb", textDecoration: "none" }}>الرئيسية</a>
        <span>›</span>
        <span style={{ color: "#64748b" }}>الأدوات الإسلامية</span>
      </nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>🕌 الأدوات الإسلامية</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>
          أدوات إسلامية فريدة لمساعدتك في عباداتك اليومية. حاسبة الميراث الإسلامي حسب الشريعة، حاسبة الزكاة للمال والذهب والأسهم، تحويل التاريخ الهجري والميلادي، حاسبة العمر، مواقيت الصلاة، تحديد اتجاه القبلة، المسبحة الإلكترونية للتسبيح والذكر، حاسبة العمرة مع جدول المناسك، وحاسبة الفدية والكفارة بأنواعها الأربعة. كل الأدوات مبنية على أسس شرعية صحيحة.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((tool) => (
          <a key={tool.href} href={tool.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
              <span style={{ fontSize: "2rem", flexShrink: 0 }}>{tool.icon}</span>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{tool.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "#64748b" }}>{tool.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
      {/* thin-expansion-prose */}
      <div style={{ background: "white", borderRadius: "16px", padding: "24px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"كيف تختار الحاسبة الإسلامية المناسبة لحاجتك"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"تختلف الحاسبات الإسلامية بحسب الحكم الذي تسأل عنه. حاسبة الميراث تقسم التركة على الورثة وفق الأنصبة الشرعية، ويبدأ الحساب بتنزيل الديون والوصايا ثم توزيع الباقي. حاسبة الزكاة تجمع النقود والذهب والأسهم ثم تقارنها بالنصاب لتخرج مقدار الزكاة. أما أدوات القبلة ومواقيت الصلاة فتعتمد على موقعك الجغرافي لا على أرقام تدخلها بنفسك. لذلك حدد أولًا نوع الحكم الذي تريده قبل اختيار الأداة المناسبة له."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"بعض الأدوات تعمل بالحساب وبعضها للعرض فقط. حاسبة العمر وحاسبة العمرة تعطيك أرقامًا تقديرية تحتاج إلى مراجعة، بينما المسبحة الإلكترونية ومواقيت الصلاة أدوات متابعة يومية. عند إدخال البيانات اكتب التاريخ والأرقام بدقة، لأن خطأً في شهر أو في كمية الذهب يغيّر النتيجة كاملة. والرجوع إلى أهل العلم يبقى ضروريًا في المسائل المركبة كالميراث والفدية قبل الاعتماد على أي رقم. وسجّل أسماء الورثة وأوصافهم بدقة لأن الاسم المبهم أو المكرر يفسد الحساب."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"نصائح لضبط مدخلات الحاسبات الشرعية"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"في حاسبة الميراث أدخل قائمة الورثة بدقة: الزوج أو الزوجة، والأبناء والبنات، والأب والأم، والإخوة إن وُجدوا. لكل وارث نصيب مفروض أو نصيب بالتعصيب، ووجود الفرع الوارث يغيّر نصيب الأم مثلًا من الثلث إلى السدس. اذكر الوصية إن كانت أقل من ثلث التركة لأنها تُنفَّذ قبل القسمة. أي تصنيف خاطئ للوارث يؤدي إلى توزيع غير صحيح، فراجع شجرة العائلة جيدًا قبل الاعتماد على الناتج."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"في حاسبة الزكاة أدخل قيمة كل صنف على حدة ثم اجمعها، فالنصاب يختلف بين الذهب والفضة والنقود. أدخل الدين الذي عليك إن كان حالًّا لتخصمه من الوعاء الزكوي. حاسبة الفدية والكفارة تحتاج تحديد نوع الحالة: كفارة يمين أم جماع أم فدية صيام، لأن مقدار كل واحدة مختلف. وللحج والعمرة استخدم الحاسبة لتقدير المصروفات فقط لا للحكم الشرعي. أما التقويم الهجري فيحوّل التواريخ حسب الرؤية، وقد يختلف اليوم بين بلد وآخر."}</p>
      </div>
      <div style={{ background: "white", borderRadius: "16px", padding: "24px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "16px" }}>أسئلة شائعة عن الأدوات الإسلامية</h2>
        {[
          { q: "كيف يُحسب الميراث في الإسلام؟", a: "يُقسم حسب أنصبة محددة في سورة النساء. أصحاب الفروض يأخذون أنصبتهم أولاً، ثم يوزع الباقي على العصبات." },
          { q: "ما نصاب الزكاة؟", a: "85 جرام ذهب خالص أو 595 جرام فضة. إذا امتلكت هذا المقدار وحال عليه الحول (سنة هجرية)، تلزمك زكاة 2.5٪." },
          { q: "متى بدأ التقويم الهجري؟", a: "من هجرة النبي محمد ﷺ من مكة إلى المدينة عام 622 ميلادي." },
          { q: "كيف أحدد اتجاه القبلة؟", a: "استخدم أداة تحديد القبلة عبر السماح بالوصول لموقعك، أو اعرف أن القبلة تقريباً ناحية الجنوب الشرقي من شمال العالم." },
        ].map((faq, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
            <div style={{ padding: "14px 16px", background: "#f8fafc", fontWeight: 600, fontSize: "0.9rem", color: "#374151" }}>{faq.q}</div>
            <div style={{ padding: "14px 16px", fontSize: "0.875rem", color: "#4b5563", lineHeight: 1.8, background: "white" }}>{faq.a}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}>
        <a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة</h2>
        {[
          { q: "كيف يُحسب الميراث في الإسلام؟", a: "يُقسم حسب أنصبة محددة في سورة النساء. أصحاب الفروض يأخذون أنصبتهم أولاً، ثم يوزع الباقي على العصبات." },
          { q: "ما نصاب الزكاة؟", a: "85 جرام ذهب خالص أو 595 جرام فضة. إذا امتلكت هذا المقدار وحال عليه الحول (سنة هجرية)، تلزمك زكاة 2.5٪." },
          { q: "متى بدأ التقويم الهجري؟", a: "من هجرة النبي محمد ﷺ من مكة إلى المدينة عام 622 ميلادي." },
          { q: "كيف أحدد اتجاه القبلة؟", a: "استخدم أداة تحديد القبلة عبر السماح بالوصول لموقعك، أو اعرف أن القبلة تقريباً ناحية الجنوب الشرقي من شمال العالم." },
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
