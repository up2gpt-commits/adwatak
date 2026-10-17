import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "عد الكلمات, حول الأحرف, تدقق الإملاء — أدوات نصية ذكية", description: "عداد الكلمات، تحويل حالة النص، تحويل الأرقام لحروف، مولد النص العربي، تنظيف النص، مقارنة النصوص.", alternates: { canonical: "https://adwatak.cloud/category/text", languages: categoryAlternates("text") } };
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
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}><a href="/" style={{ color: "#2563eb" }}>الرئيسية</a><span>›</span><span style={{ color: "#64748b" }}>أدوات نصية</span></nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>📝 أدوات النصوص والكتابة</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>أدوات نصية متنوعة للكتّاب والطلاب ومتخصصي SEO. عداد الكلمات والحروف يدعم العربية والإنجليزية، تحويل حالة النص، تحويل الأرقام لكلمات عربية، مولد النص العربي، تنظيف النص، ومقارنة نصين.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((t) => (<a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}><div style={{ display: "flex", gap: "14px" }}><span style={{ fontSize: "2rem" }}>{t.icon}</span><div><h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3><p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p></div></div></a>))}
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}><a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a></div>
    </div>
  );
}
