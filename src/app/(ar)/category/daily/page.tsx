import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "أدوات PDF والصور والحاسبة — كل ما تحتاجه يوميًا مجانًا", description: "حاسبة BMI، ساعة إيقاف ومؤقت، عداد حروف السوشيال. أدوات مفيدة لكل يوم.", alternates: { canonical: "https://adwatak.cloud/category/daily", languages: categoryAlternates("daily") } };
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
      <nav style={{ fontSize: "0.85rem", color: "#94a3b8", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}><a href="/" style={{ color: "#2563eb" }}>الرئيسية</a><span>›</span><span style={{ color: "#64748b" }}>يومية</span></nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>🌟 أدوات يومية مفيدة</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>أدوات يومية بسيطة ومفيدة. حاسبة مؤشر كتلة الجسم BMI لمعرفة وزنك المثالي، ساعة إيقاف مع لفات ومؤقت تنازلي للرياضة والطبخ، وعداد حروف مخصص لمنصات التواصل الاجتماعي.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px", marginBottom: "48px" }}>
        {tools.map((t) => (<a key={t.href} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}><div style={{ display: "flex", gap: "14px" }}><span style={{ fontSize: "2rem" }}>{t.icon}</span><div><h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#0f172a", marginBottom: "2px" }}>{t.title}</h3><p style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</p></div></div></a>))}
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}><a href="/" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>← العودة لكل الأدوات</a></div>
    </div>
  );
}
