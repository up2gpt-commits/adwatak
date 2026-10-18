import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "محوّلات التاريخ والعملات والوحدات", description: "محولات الملفات والوحدات: دمج PDF وتحويل الصور إلى PDF وتحويل الوحدات والألوان والتاريخ الهجري والميلادي والعملات والبكسل والحرارة والمناطق الزمنية.", alternates: { canonical: "https://adwatak.cloud/category/converters", languages: categoryAlternates("converters") } };
const tools = [
  { title: "دمج ملفات PDF", icon: "📎", href: "/tools/pdf-merger", desc: "ادمج عدة PDF في ملف واحد" },
  { title: "صورة إلى PDF", icon: "🖼️", href: "/tools/image-to-pdf", desc: "حوّل الصور إلى ملف PDF" },
  { title: "تحويل الوحدات", icon: "📐", href: "/tools/unit-converter", desc: "الطول والوزن والحجم والحرارة" },
  { title: "تحويل الألوان", icon: "🎨", href: "/tools/color-converter", desc: "HEX ↔ RGB ↔ HSL مع معاينة" },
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
    numberOfItems: 4,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "دمج ملفات PDF",
              "url": "https://adwatak.cloud/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "صورة إلى PDF",
              "url": "https://adwatak.cloud/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "تحويل الوحدات",
              "url": "https://adwatak.cloud/tools/unit-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "تحويل الألوان",
              "url": "https://adwatak.cloud/tools/color-converter"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "هل ملفاتي آمنة؟",
        acceptedAnswer: { "@type": "Answer", text: "نعم، كل المعالجة تتم في المتصفح ولا تُرفع لأي خادم." },
      },
      {
        "@type": "Question",
        name: "ما وحدات القياس المدعومة؟",
        acceptedAnswer: { "@type": "Answer", text: "أكثر من 10 أنواع: طول، وزن، حجم، حرارة، سرعة، مساحة، ضغط، طاقة وغيرها." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">محولات الملفات والوحدات</span>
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
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}><a href="/" style={{ color: "#2563eb" }}>الرئيسية</a><span>›</span><span style={{ color: "#64748b" }}>محولات</span></nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>🔄 محولات الملفات والوحدات</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>حوّل بين الصيغ المختلفة بسهولة. دمج ملفات PDF، تحويل الصور إلى PDF، تحويل وحدات القياس (طول، وزن، حجم، حرارة)، وتحويل الألوان بين HEX وRGB وHSL. كل المحولات تعمل في المتصفح بدون رفع ملفات.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((t) => (<a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}><div style={{ display: "flex", gap: "14px" }}><span style={{ fontSize: "2rem" }}>{t.icon}</span><div><h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3><p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p></div></div></a>))}
      </div>
      <div style={{ background: "white", borderRadius: "16px", padding: "24px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "16px" }}>أسئلة شائعة</h2>
        {[
          { q: "هل ملفاتي آمنة؟", a: "نعم، كل المعالجة تتم في المتصفح ولا تُرفع لأي خادم." },
          { q: "ما وحدات القياس المدعومة؟", a: "أكثر من 10 أنواع: طول، وزن، حجم، حرارة، سرعة، مساحة، ضغط، طاقة وغيرها." },
        ].map((faq, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
            <div style={{ padding: "14px 16px", background: "#f8fafc", fontWeight: 600, fontSize: "0.9rem", color: "#374151" }}>{faq.q}</div>
            <div style={{ padding: "14px 16px", fontSize: "0.875rem", color: "#4b5563", lineHeight: 1.8, background: "white" }}>{faq.a}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}><a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a></div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة</h2>
        {[
          { q: "هل ملفاتي آمنة؟", a: "نعم، كل المعالجة تتم في المتصفح ولا تُرفع لأي خادم." },
          { q: "ما وحدات القياس المدعومة؟", a: "أكثر من 10 أنواع: طول، وزن، حجم، حرارة، سرعة، مساحة، ضغط، طاقة وغيرها." },
        ].map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">محولات الملفات والوحدات المجانية عبر الإنترنت</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">استخدم محولات مجانية تعمل داخل المتصفح دون تسجيل: ادمج ملفات PDF متعددة في ملف واحد عبر PDF Merger، وحوّل صور JPG وPNG إلى PDF منظمة عبر Image to PDF، ثم بدّل بين وحدات الطول والوزن والمساحة باستخدام Unit Converter. جميع الأدوات سريعة وتحافظ على جودة ملفاتك.</p>
        <p className="text-sm text-gray-600 leading-relaxed">لتحويلات يومية دقيقة جرّب Color Converter لتحويل أكواد HEX وRGB وHSL، وHijri ↔ Gregorian Converter للتواريخ الهجرية والميلادية، وCurrency Converter لأسعار العملات، وPixel Converter لأبعاد الشاشات، وTemperature Converter بين مئوية وفهرنهايت، وTimezone Converter لفرق التوقيت بين المدن.</p>
      </div>

    </div>
  );
}
