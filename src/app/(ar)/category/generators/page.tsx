import { categoryAlternates } from "@/lib/category-alternates";

export const metadata = { title: "مولدات QR وباركود وفواتير وكلمات سر", description: "المولدات: توليد رمز QR وروابط واتساب وكلمات المرور والفواتير والأرقام العشوائية والأسماء والباركود وقراءة QR وكتابة المقالات بالذكاء الاصطناعي.", alternates: { canonical: "https://adwatak.cloud/category/generators", languages: categoryAlternates("generators") } };

const tools = [
  { title: "مولد QR Code", icon: "🔳", href: "/tools/qr-generator", desc: "إنشاء QR Code لرابط أو نص" },
  { title: "قارئ QR Code", icon: "📷", href: "/tools/qr-reader", desc: "فك رموز QR من صورة مرفوعة" },
  { title: "مولد باركود", icon: "📊", href: "/tools/barcode-generator", desc: "باركود المنتجات للمتاجر والمخازن" },
  { title: "رابط واتساب مباشر", icon: "💬", href: "/tools/whatsapp-link", desc: "رابط يفتح واتساب مباشرة" },
  { title: "مولد كلمات السر", icon: "🔐", href: "/tools/password-generator", desc: "كلمات سر قوية وآمنة" },
  { title: "مولد الفواتير", icon: "🧾", href: "/tools/invoice-generator", desc: "فاتورة عربية احترافية" },
  { title: "مولد أرقام عشوائية", icon: "🎲", href: "/tools/random-number", desc: "أرقام عشوائية بين نطاق محدد" },
  { title: "مولد أسماء", icon: "👤", href: "/tools/name-generator", desc: "أسماء عربية وإنجليزية" },
  { title: "مولد التوقيع", icon: "✍️", href: "/tools/signature-maker", desc: "توقيع إلكتروني للعقود والمستندات" },
  { title: "كاتب المقالات بالذكاء الاصطناعي", icon: "🤖", href: "/tools/ai-essay-writer", desc: "مسودات منظمة حسب العنوان والنقاط" },
];

const faqs = [
  { q: "ما طول كلمة السر المثالي؟", a: "12 حرف كحد أدنى، والأفضل 16 إلى 20 حرفًا مع مزيج من الأحرف الكبيرة والصغيرة والأرقام والرموز. الطول أهم من التعقيد: كل حرف إضافي يزيد عدد الاحتمالات الذي يحتاج المهاجم لتجربته، لذلك عبارة طويلة سهلة التذكر أقوى من كلمة قصيرة معقدة." },
  { q: "هل تظهر بياناتي في رمز QR؟", a: "الرمز نفسه يحتوي على البيانات التي تكتبها، لأنه يعمل دون اتصال بالإنترنت. لا نحفظ محتوى الرمز ولا رقم الرابط على خادمنا، لذا لا تضع في الرمز بيانات حساسة ككلمات السر أو أرقام الهوية إن كنت ستطبعه في مكان عام." },
  { q: "هل رابط واتساب يحتفظ بالرقم؟", a: "لا، الرابط يفتح المحادثة مباشرة دون حفظ الرقم في دفتر الهاتف. يمكنك إضافة نص جاهز يظهر تلقائيًا في خانة الرسالة، وهو مفيد لمتاجر التجزئة والدعم الفني." },
  { q: "هل الفواتير المُولّدة صالحة ضريبيًا؟", a: "المولد ينشئ فاتورة منسقة تحتوي بيانات البائع والمشتري والبنود والمجموع، وهي صالحة للاستخدام الداخلي والإرسال للعميل. أما الاعتماد الرسمي فيتطلب بيانات تسجيل ضريبي ومتطلبات خاصة بجهتك، فراجع المحاسب قبل الاعتماد عليها رسميًا." },
  { q: "هل يمكنني استخدام المولدات لأغراض تجارية؟", a: "نعم، المخرجات بلا علامة مائية ولا قيود على الاستخدام التجاري. الفواتير والأسماء والباركود والرموز التي تنشئها ملكك، ويمكنك استخدامها في متجرك أو عملك دون ذكر المصدر." },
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
        <span className="text-gray-700">المولدات</span>
      </nav>
      <div style={{ background: "white", borderRadius: "16px", padding: "32px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#0f172a", marginBottom: "8px" }}>⚡ المولدات</h1>
        <p style={{ fontSize: "0.95rem", color: "#64748b", lineHeight: 1.8 }}>مولدات جاهزة تُنتج لك ما تحتاجه في ثوانٍ: رمز QR للروابط والبيانات، باركود للمنتجات، رابط واتساب مباشر، كلمة سر قوية، فاتورة احترافية، أرقام عشوائية، أسماء عربية وإنجليزية، وتوقيع إلكتروني. كلها تعمل داخل المتصفح بلا تسجيل ولا تثبيت برامج.</p>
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
        <h2 className="text-lg font-bold text-gray-900 mb-3">ما الذي تولّده هذه الأدوات؟</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          فئة المولدات تحوّل المدخلات البسيطة إلى مخرجات جاهزة للاستخدام. مولد QR Code يأخذ رابطًا أو نصًا أو بيانات اتصال ويعيد رمزًا قابلًا للطباعة أو المشاركة، ومولد الباركود يفعل الشيء نفسه لأرقام المنتجات التي تقرأها أجهزة الكاشير في المتاجر والمخازن. الفرق بينهما عملي: QR يحمل بيانات أكثر ويقرأ بالكاميرا، والباركود خطي تُقرأه أجهزة المسح الضوئي بسرعة.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          أما المولدات النصية فتخدم الإنتاج اليومي: مولد كلمات السر يبني كلمة مرور عشوائية بطول وتركيبة تحددها، ومولد الفواتير ينشئ مستندًا منسقًا بالبنود والضريبة والمجموع، ومولد الأرقام العشوائية يساعد في السحب والاختيار والقرعة، ومولد الأسماء يعطي أسماء مقترحة للمشاريع والشخصيات والحسابات.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          ويأتي مولد التوقيع في آخر القائمة لكنه من أكثرها استخدامًا في العمل: ارسم توقيعك بالماوس أو بإصبعك على الجوال، ثم نزّله بخلفية شفافة وأدرجه في العقود والفواتير والخطابات الرسمية.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">كيف تعمل المولدات داخل المتصفح؟</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          كل مولّد هنا يعمل بالكامل على جهازك، فلا تُرسل مدخلاتك إلى أي خادم ولا نحتفظ بنسخة منها. الرمز أو الباركود أو الفاتورة يُبنى لحظة الضغط على الزر، وينتج ملفًا أو صورة تنزّلها مباشرة. هذا يعني أن البيانات التي تكتبها — رقم جوال، بيانات فاتورة، اسم عميل — تبقى محليًا، ولا يظهر منها شيء عندنا.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          كلمة السر المُولّدة تُبنى عشوائيًا في متصفحك، ولا تُرسل ولا تُسجَّل. نوصي دائمًا بحفظها في مدير كلمات سر بدلًا من نسخها في ملف نصي، وباستخدام كلمة مختلفة لكل خدمة حتى لا تفتح تسرّبًا واحدًا بقية حساباتك.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">أمثلة استخدام من العمل اليومي</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          صاحب متجر يطبع رمز QR على بطاقة المنتج ليصل العميل إلى صفحة الشراء بمسح واحد، ومخزن يستخدم الباركود لتسريع الجرد عند الكاشير. مسوّق يضع رمزًا على منشور مطبوع يقود إلى رابط واتساب مباشر، وموظف إداري يصدر فاتورة منسقة ويوقّعها إلكترونيًا قبل إرسالها بالبريد.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed">
          وفي الجانب الشخصي: كلمة مرور جديدة بعد أي تسريب، ورقم عشوائي لسحب مسابقة عادلة، واسم مقترح لمشروع أو حساب جديد. كل هذه الحالات تحتاج أداة سريعة تفتح في ثانية، وهذا سبب وجود هذه الفئة: لا تحميل برامج، ولا إنشاء حساب، ولا انتظار.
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
