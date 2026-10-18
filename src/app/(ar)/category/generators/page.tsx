import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "مولدات QR وباركود وفواتير وكلمات سر", description: "المولدات: توليد رمز QR وروابط واتساب وكلمات المرور والفواتير والأرقام العشوائية والأسماء والباركود وقراءة QR وكتابة المقالات بالذكاء الاصطناعي.", alternates: { canonical: "https://adwatak.cloud/category/generators", languages: categoryAlternates("generators") } };
const tools = [
  { title: "مولد QR Code", icon: "🔳", href: "/tools/qr-generator", desc: "إنشاء QR Code لرابط أو نص" },
  { title: "رابط واتساب مباشر", icon: "💬", href: "/tools/whatsapp-link", desc: "رابط يفتح واتساب مباشرة" },
  { title: "مولد كلمات السر", icon: "🔐", href: "/tools/password-generator", desc: "كلمات سر قوية وآمنة" },
  { title: "مولد الفواتير", icon: "🧾", href: "/tools/invoice-generator", desc: "فاتورة إعربية احترافية" },
  { title: "مولد أرقام عشوائية", icon: "🎲", href: "/tools/random-number", desc: "أرقام عشوائية بين نطاق محدد" },
  { title: "مولد أسماء", icon: "👤", href: "/tools/name-generator", desc: "أسماء عربية وإنجليزية" },
];
export default function GeneratorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "المولدات", "item": "https://adwatak.cloud/category/generators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "المولدات",
    numberOfItems: 6,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "مولد QR Code",
              "url": "https://adwatak.cloud/tools/qr-generator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "رابط واتساب مباشر",
              "url": "https://adwatak.cloud/tools/whatsapp-link"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "مولد كلمات السر",
              "url": "https://adwatak.cloud/tools/password-generator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "مولد الفواتير",
              "url": "https://adwatak.cloud/tools/invoice-generator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "مولد أرقام عشوائية",
              "url": "https://adwatak.cloud/tools/random-number"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "مولد أسماء",
              "url": "https://adwatak.cloud/tools/name-generator"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "ما طول كلمة السر المثالي؟",
        acceptedAnswer: { "@type": "Answer", text: "12 حرف كحد أدنى. يفضل 16-20 حرف مع مزيج من الأحرف والأرقام والرموز." },
      },
      {
        "@type": "Question",
        name: "هل رابط واتساب يحتفظ بالرقم؟",
        acceptedAnswer: { "@type": "Answer", text: "لا، الرابط يفتح المحادثة مباشرة بدون حفظ الرقم." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">المولدات</span>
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
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}><a href="/" style={{ color: "#2563eb" }}>الرئيسية</a><span>›</span><span style={{ color: "#64748b" }}>مولدات</span></nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>⚡ المولدات</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>أدوات توليد سريعة ومفيدة. مولد QR Code لإنشاء رموز QR للروابط والنصوص، رابط واتساب مباشر، مولد كلمات سر قوية، مولد فواتير احترافية، مولد أرقام عشوائية، ومولد أسماء عربية وإنجليزية.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((t) => (<a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}><div style={{ display: "flex", gap: "14px" }}><span style={{ fontSize: "2rem" }}>{t.icon}</span><div><h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3><p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p></div></div></a>))}
      </div>
      <div style={{ background: "white", borderRadius: "16px", padding: "24px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#0f172a", marginBottom: "16px" }}>أسئلة شائعة</h2>
        {[
          { q: "ما طول كلمة السر المثالي؟", a: "12 حرف كحد أدنى. يفضل 16-20 حرف مع مزيج من الأحرف والأرقام والرموز." },
          { q: "هل رابط واتساب يحتفظ بالرقم؟", a: "لا، الرابط يفتح المحادثة مباشرة بدون حفظ الرقم." },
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
          { q: "ما طول كلمة السر المثالي؟", a: "12 حرف كحد أدنى. يفضل 16-20 حرف مع مزيج من الأحرف والأرقام والرموز." },
          { q: "هل رابط واتساب يحتفظ بالرقم؟", a: "لا، الرابط يفتح المحادثة مباشرة بدون حفظ الرقم." },
        ].map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">مولدات مجانية للروابط والرموز والملفات</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">أنشئ ما تحتاجه فوراً: QR Code Generator لروابط وبيانات، وWhatsApp Link لرابط محادثة مباشر، وPassword Generator لكلمات مرور قوية، وInvoice Generator لفواتير جاهزة للطباعة، وRandom Number Generator للاختيار العشوائي، وName Generator لأسماء مبتكرة، وBarcode Generator لأكواد المنتجات.</p>
        <p className="text-sm text-gray-600 leading-relaxed">أكمل سير عملك بأدوات قراءة وكتابة: استخدم QR Code Reader لفك رموز الصور المرفوعة، وAI Essay Writer لصياغة مسودات مقالات منظمة حسب العنوان والنقاط. كل المولدات تعمل مباشرة في المتصفح دون تثبيت برامج أو إنشاء حساب.</p>
      </div>

    </div>
  );
}
