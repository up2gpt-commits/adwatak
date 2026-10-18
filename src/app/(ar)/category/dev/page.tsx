import type { Metadata } from "next";
import { categoryAlternates } from "@/lib/category-alternates";

export const metadata: Metadata = {
  title: "أدوات المطورين — JSON و Base64 و Hash",
  description: "أدوات مجانية للمطورين: JSON Formatter، Base64 Encoder، Hash Generator، CSS Minifier، Markdown Editor، IP Lookup، URL Encoder، SEO Audit، Keyword Research، وSEO Content Generator.",
  alternates: { canonical: "https://adwatak.cloud/category/dev", languages: categoryAlternates("dev") },
};

const tools = [
  { title: "منسّق JSON", icon: "📋", href: "/tools/json-formatter", desc: "تنسيق وتجميل ملفات JSON مع التحقق من الأخطاء" },
  { title: "مُشفّر Base64", icon: "🔄", href: "/tools/base64-encoder", desc: "تشفير وفك تشفير Base64 للنصوص والصور" },
  { title: "مولّد الهاش", icon: "#️⃣", href: "/tools/hash-generator", desc: "MD5, SHA-1, SHA-256, SHA-512 فوري" },
  { title: "مُصغّر CSS", icon: "🗜️", href: "/tools/css-minifier", desc: "ضغط وتنسيق أكواد CSS بنقرة واحدة" },
  { title: "محرّر Markdown", icon: "✏️", href: "/tools/markdown-editor", desc: "كتابة Markdown مع معاينة مباشرة بالعربي" },
  { title: "باحث IP", icon: "🌐", href: "/tools/ip-lookup", desc: "الكشف عن موقع أي عنوان IP ومزود الخدمة" },
  { title: "مُشفّر الروابط", icon: "🔗", href: "/tools/encoder", desc: "URL Encode و Decode وفك الترميز" },
  { title: "تدقيق SEO", icon: "🔍", href: "/tools/seo-audit", desc: "تحليل شامل للـSEO واكتشاف الأخطاء" },
  { title: "بحث كلمات مفتاحية", icon: "🎯", href: "/tools/keyword-research", desc: "اقتراح كلمات مفتاحية لتحسين البحث" },
  { title: "مولّد محتوى SEO", icon: "✨", href: "/tools/seo-content-generator", desc: "توليد محتوى محسّن لمحركات البحث" },
  { title: "توليد UUID", icon: "🔑", href: "/tools/uuid-generator", desc: "UUID v4/v7 فريد للجداول والـAPI" },
];

export default function DevCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: "https://adwatak.cloud/" },
      { "@type": "ListItem", position: 2, name: "أدوات تطوير الويب", item: "https://adwatak.cloud/category/dev" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "أدوات تطوير الويب",
    numberOfItems: 11,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: `https://adwatak.cloud${t.href}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "ما الفرق بين JSON Formatter و JSON Validator؟",
        acceptedAnswer: { "@type": "Answer", text: "منسّق JSON ينظّم التنسيق ويضيف المسافات والتباعد. المُحلّل يتحقق من صحة الصيغة ويظهر الأخطاء إن وجدت. الأداة تجمع الاثنان في واجهة واحدة." },
      },
      {
        "@type": "Question",
        name: "هل بياناتي آمنة عند استخدام هذه الأدوات؟",
        acceptedAnswer: { "@type": "Answer", text: "نعم — كل الأدوات تعمل محليًا في متصفحك. لا يتم رفع أي ملف أو نص إلى الخادم. خصوصيتك محفوظة بالكامل." },
      },
      {
        "@type": "Question",
        name: "كيف أحسب hash لملف كبير؟",
        acceptedAnswer: { "@type": "Answer", text: "استخدم مولّد الهاش: الصق النص أو ارفع الملف وسيُولَّد MD5 أو SHA-256 فورًا. مفيد للتحقق من سلامة التحميل ومقارنة الملفات." },
      },
      {
        "@type": "Question",
        name: "ما هو SEO Audit وكيف يساعد موقعي؟",
        acceptedAnswer: { "@type": "Answer", text: "تدقيق SEO يفحص صفحتك ويكشف أخطاء العناوين، الوصف، الهيكل، والروابط. التقرير يوضح نقاط القوة والضعف مع توصيات عملية للترتيب." },
      },
    ],
  };
  return (
    <div className="max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">أدوات تطوير الويب</span>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
        <a href="/" className="text-blue-600 no-underline">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-500">أدوات المطورين</span>
      </nav>
      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">💻 أدوات تطوير الويب</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          مجموعة أدوات احترافية للمطورين ووسطاء الويب. منسّق JSON للتحقق والتنسيق، مُشفّر Base64 للنصوص والصور، مولّد هاشات MD5 وSHA-256 للتحقق من سلامة الملفات. مصغّر CSS لضغط الأكواد، ومحرر Markdown للمعاينة الفورية. باحث عناوين IP، ومُشفّر URLs، وأدوات SEO: تدقيق شامل، بحث كلمات مفتاحية، وتوليد محتوى محسّن. كلها مجانية وتعمل في المتصفح بدون تسجيل.
        </p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <a key={tool.href} href={tool.href} className="tool-card">
            <div className="tool-card-inner">
              <span className="tool-icon">{tool.icon}</span>
              <div>
                <h3 className="tool-title">{tool.title}</h3>
                <p className="tool-desc">{tool.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة عن أدوات المطورين</h2>
        {[
          { q: "ما الفرق بين JSON Formatter و JSON Validator؟", a: "منسّق JSON ينظّم التنسيق ويضيف المسافات والتباعد. المُحلّل يتحقق من صحة الصيغة ويظهر الأخطاء إن وجدت. الأداة تجمع الاثنان في واجهة واحدة." },
          { q: "هل بياناتي آمنة عند استخدام هذه الأدوات؟", a: "نعم — كل الأدوات تعمل محليًا في متصفحك. لا يتم رفع أي ملف أو نص إلى الخادم. خصوصيتك محفوظة بالكامل." },
          { q: "كيف أحسب hash لملف كبير؟", a: "استخدم مولّد الهاش: الصق النص أو ارفع الملف وسيُولَّد MD5 أو SHA-256 فورًا. مفيد للتحقق من سلامة التحميل ومقارنة الملفات." },
          { q: "ما هو SEO Audit وكيف يساعد موقعي؟", a: "تدقيق SEO يفحص صفحتك ويكشف أخطاء العناوين، الوصف، الهيكل، والروابط. التقرير يوضح نقاط القوة والضعف مع توصيات عملية للترتيب." },
        ].map((faq, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{faq.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{faq.a}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="/" className="text-blue-600 no-underline font-semibold">← العودة لكل الأدوات</a>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة</h2>
        {[
          { q: "ما الفرق بين JSON Formatter و JSON Validator؟", a: "منسّق JSON ينظّم التنسيق ويضيف المسافات والتباعد. المُحلّل يتحقق من صحة الصيغة ويظهر الأخطاء إن وجدت. الأداة تجمع الاثنان في واجهة واحدة." },
          { q: "هل بياناتي آمنة عند استخدام هذه الأدوات؟", a: "نعم — كل الأدوات تعمل محليًا في متصفحك. لا يتم رفع أي ملف أو نص إلى الخادم. خصوصيتك محفوظة بالكامل." },
          { q: "كيف أحسب hash لملف كبير؟", a: "استخدم مولّد الهاش: الصق النص أو ارفع الملف وسيُولَّد MD5 أو SHA-256 فورًا. مفيد للتحقق من سلامة التحميل ومقارنة الملفات." },
          { q: "ما هو SEO Audit وكيف يساعد موقعي؟", a: "تدقيق SEO يفحص صفحتك ويكشف أخطاء العناوين، الوصف، الهيكل، والروابط. التقرير يوضح نقاط القوة والضعف مع توصيات عملية للترتيب." },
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
