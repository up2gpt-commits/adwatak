import type { Metadata } from "next";
import { categoryAlternates } from "@/lib/category-alternates";

export const metadata: Metadata = {
  title: "حاسبات القروض والأقساط والفائدة",
  description: "الحاسبات المالية: حاسبة الرهن العقاري والقروض والقسط الشهري والفائدة المركبة وهامش الربح والراتب في الإمارات والسعودية وأسعار الذهب والعملات.",
  alternates: { canonical: "https://adwatak.cloud/category/calculators", languages: categoryAlternates("calculators") },
};

const tools = [
  { title: "حاسبة القرض العقاري", icon: "🏠", href: "/tools/mortgage-calculator", desc: "احسب القسط الشهري مع جدول الاستفلال" },
  { title: "حاسبة القرض الشخصي", icon: "💰", href: "/tools/loan-calculator", desc: "احسب أقساط القرض الشخصي" },
  { title: "حاسبة التقسيط", icon: "📊", href: "/tools/installment-calculator", desc: "احسب قيمة القسط لأي عملية تقسيط" },
  { title: "حاسبة EMI", icon: "🧮", href: "/tools/emi-calculator", desc: "القسط الشهري الثابت" },
  { title: "حاسبة هامش الربح", icon: "📈", href: "/tools/profit-margin", desc: "احسب هامش الربح والمارك أب" },
  { title: "حاسبة الضريبة المضافة", icon: "🏛️", href: "/tools/vat-calculator", desc: "احسب VAT — السعودية 15٪ أو الإمارات 5٪" },
  { title: "حاسبة الراتب الإماراتي", icon: "🇦🇪", href: "/tools/uae-salary-calculator", desc: "احسب راتبك الصافي مع خصم التقاعد وتأمين البطالة" },
  { title: "حاسبة الراتب السعودي", icon: "🇸🇦", href: "/tools/saudi-salary-calculator", desc: "احسب راتبك الصافي مع خصومات GOSI وساند" },
  { title: "حاسبة الراتب الصافي", icon: "💵", href: "/tools/salary-calculator", desc: "راتبك بعد التأمينات والاستقطاعات" },
  { title: "محوّل العملات", icon: "💱", href: "/tools/currency-converter", desc: "تحويل بين العملات العربية والعالمية" },
  { title: "حاسبة الفائدة المركبة", icon: "📈", href: "/tools/compound-interest", desc: "احسب عائد استثمارك مع الفائدة المركبة" },
  { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator", desc: "احسب قيمة الذهب والزكاة والنصاب" },
];

export default function CalculatorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://adwatak.cloud/" },
      { "@type": "ListItem", "position": 2, "name": "الحاسبات المالية", "item": "https://adwatak.cloud/category/calculators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "الحاسبات المالية",
    numberOfItems: 12,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "حاسبة القرض العقاري",
              "url": "https://adwatak.cloud/tools/mortgage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "حاسبة القرض الشخصي",
              "url": "https://adwatak.cloud/tools/loan-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "حاسبة التقسيط",
              "url": "https://adwatak.cloud/tools/installment-calculator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "حاسبة EMI",
              "url": "https://adwatak.cloud/tools/emi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "حاسبة هامش الربح",
              "url": "https://adwatak.cloud/tools/profit-margin"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "حاسبة الضريبة المضافة",
              "url": "https://adwatak.cloud/tools/vat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "حاسبة الراتب الإماراتي",
              "url": "https://adwatak.cloud/tools/uae-salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "حاسبة الراتب السعودي",
              "url": "https://adwatak.cloud/tools/saudi-salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "حاسبة الراتب الصافي",
              "url": "https://adwatak.cloud/tools/salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "محوّل العملات",
              "url": "https://adwatak.cloud/tools/currency-converter"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "حاسبة الفائدة المركبة",
              "url": "https://adwatak.cloud/tools/compound-interest"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "حاسبة الذهب",
              "url": "https://adwatak.cloud/tools/gold-calculator"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "كيف أحسب القسط الشهري للقرض العقاري؟",
        acceptedAnswer: { "@type": "Answer", text: "استخدم حاسبة القرض العقاري: أدخل سعر العقار، الدفعة الأولى، نسبة الفائدة، ومدة القرض. ستحصل على القسط الشهري وإجمالي الفائدة وجدول الاستفلال السنوي." },
      },
      {
        "@type": "Question",
        name: "ما الفرق بين EMI والفائدة البسيطة؟",
        acceptedAnswer: { "@type": "Answer", text: "EMI (القسط الشهري الثابت) يبقى ثابتاً لكن نسبة الأصل vs الفائدة تتغير كل شهر. الفائدة البسيطة تُحسب على المبلغ الأصلي فقط." },
      },
      {
        "@type": "Question",
        name: "كيف أحسب هامش الربح؟",
        acceptedAnswer: { "@type": "Answer", text: "هامش الربح = (سعر البيع - التكلفة) ÷ سعر البيع × 100. مثال: تكلفة 80 ريال، بيع 100 ريال = هامش ربح 20٪." },
      },
      {
        "@type": "Question",
        name: "ما نسبة الضريبة المضافة في السعودية؟",
        acceptedAnswer: { "@type": "Answer", text: "15٪ في السعودية، 5٪ في الإمارات. استخدم حاسبة VAT لحسابها تلقائياً." },
      },
    ],
  };
  return (
    <div className="max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/" className="hover:text-blue-600">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-700">الحاسبات المالية</span>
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
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
        <a href="/" className="text-blue-600 no-underline">الرئيسية</a>
        <span>›</span>
        <span className="text-gray-500">الحاسبات المالية</span>
      </nav>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">🧮 الحاسبات المالية</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          مجموعة شاملة من الحاسبات المالية تساعدك على اتخاذ قرارات مالية ذكية. احسب أقساط القروض العقارية والشخصية، قيمة التقسيط، الفائدة المركبة، هامش الربح، الضريبة المضافة، الراتب الصافي، محوّل العملات، وحاسبة الذهب والزكاة. كل الحاسبات مجانية ومحدثة حسب الأنظمة السعودية والإماراتية.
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

      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"كيف تختار الحاسبة المناسبة لحاجتك"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"تتنوع حاسبات الموقع بحسب الهدف. حاسبة القرض العقاري وحاسبة القرض الشخصي وحاسبة التقسيط وحاسبة EMI تحسب الأقساط الشهرية، لكن كل واحدة تتعامل مع مدخلات مختلفة مثل المبلغ الأصلي ومعدل الفائدة السنوي وعدد الأشهر. احسب EMI على أساس القسط الثابت الذي يجمع أصل الدين والفائدة معاً. حاسبة الراتب الإماراتي وحاسبة الراتب السعودي وحاسبة الراتب الصافي تخصم التأمينات والاستقطاعات للوصول إلى الدخل الصافي. أدخل الراتب الإجمالي لتظهر قيمة الخصومات والصافي مباشرة."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"الحاسبات التجارية والاستثمارية تكمل الصورة. حاسبة هامش الربح تحسب الفرق بين سعر البيع والتكلفة وتميّز بين الهامش والمارك أب. حاسبة الضريبة المضافة تطبّق نسبة السعودية خمسة عشر بالمئة أو الإمارات خمسة بالمئة على المبلغ قبل الضريبة. حاسبة الفائدة المركبة تُظهر نمو رأس المال عندما تُضاف الفائدة إلى الأصل في كل فترة. حاسبة الذهب تقوّم المصوغات وتحسب الزكاة والنصاب انطلاقاً من سعر الجرام اليوم، ومحوّل العملات يربط بين العملات العربية والعالمية."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"أمثلة عملية على الحسابات المالية"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"من المفيد فهم الصيغة قبل الاعتماد على النتيجة. يُحسب القسط الثابت EMI بضرب مبلغ القرض في معدل الفائدة الشهري، ثم قسمة الناتج على واحد ناقص القيمة الحالية المركبة للمعدل خلال عدد الأقساط، لذا يرتفع القسط مع الفائدة وطول المدة. أما الفائدة المركبة فتعمل عكس ذلك عند الاستثمار، إذ يضاف العائد إلى الأصل فتزداد الفائدة في كل دورة. الفرق بين الفائدة البسيطة والمركبة يتضح أكثر مع المدد الطويلة."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"في حاسبة الذهب يُقارن المال بالنصاب، وهو مقدار الذهب الذي تجب فيه الزكاة ويعادل خمسة وثمانين جراماً من الذهب، فإذا بلغ المال هذا الحد وحال عليه الحول وجبت فيه الزكاة بنسبة اثنين ونصف بالمئة. أما حاسبة الضريبة المضافة فتعتمد على نسبة الدولة، فتضيف خمسة عشر بالمئة في السعودية أو خمسة بالمئة في الإمارات، ويمكن عكس العملية لاستخراج المبلغ قبل الضريبة من الإجمالي. بهذه الطريقة تعرف صافي السعر وسعر البيع النهائي."}</p>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-4">أسئلة شائعة عن الحاسبات المالية</h2>
        {[
          { q: "كيف أحسب القسط الشهري للقرض العقاري؟", a: "استخدم حاسبة القرض العقاري: أدخل سعر العقار، الدفعة الأولى، نسبة الفائدة، ومدة القرض. ستحصل على القسط الشهري وإجمالي الفائدة وجدول الاستفلال السنوي." },
          { q: "ما الفرق بين EMI والفائدة البسيطة؟", a: "EMI (القسط الشهري الثابت) يبقى ثابتاً لكن نسبة الأصل vs الفائدة تتغير كل شهر. الفائدة البسيطة تُحسب على المبلغ الأصلي فقط." },
          { q: "كيف أحسب هامش الربح؟", a: "هامش الربح = (سعر البيع - التكلفة) ÷ سعر البيع × 100. مثال: تكلفة 80 ريال، بيع 100 ريال = هامش ربح 20٪." },
          { q: "ما نسبة الضريبة المضافة في السعودية؟", a: "15٪ في السعودية، 5٪ في الإمارات. استخدم حاسبة VAT لحسابها تلقائياً." },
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
          { q: "كيف أحسب القسط الشهري للقرض العقاري؟", a: "استخدم حاسبة القرض العقاري: أدخل سعر العقار، الدفعة الأولى، نسبة الفائدة، ومدة القرض. ستحصل على القسط الشهري وإجمالي الفائدة وجدول الاستفلال السنوي." },
          { q: "ما الفرق بين EMI والفائدة البسيطة؟", a: "EMI (القسط الشهري الثابت) يبقى ثابتاً لكن نسبة الأصل vs الفائدة تتغير كل شهر. الفائدة البسيطة تُحسب على المبلغ الأصلي فقط." },
          { q: "كيف أحسب هامش الربح؟", a: "هامش الربح = (سعر البيع - التكلفة) ÷ سعر البيع × 100. مثال: تكلفة 80 ريال، بيع 100 ريال = هامش ربح 20٪." },
          { q: "ما نسبة الضريبة المضافة في السعودية؟", a: "15٪ في السعودية، 5٪ في الإمارات. استخدم حاسبة VAT لحسابها تلقائياً." },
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
