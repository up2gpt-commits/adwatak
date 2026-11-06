import HajjCostCalculator from "./HajjCostCalculator";
import FAQSection from "../FAQSection";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema, howToSchema } from "../StructuredData";
import { HAJJ_COST_FIELDS, type HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "هل أسعار الحاسبة رسمية؟",
      answer:
        "لا. الحاسبة أداة تقدير تعتمد على الأرقام التي تدخلها. أسعار التأشيرات والطيران والسكن تختلف حسب الدولة والوكالة والموسم، لذا راجع عرض وكالة الحج والجهات الرسمية.",
    },
    {
      question: "هل التكلفة لكل حاج أم للمجموعة؟",
      answer:
        "أدخل التكلفة لكل بند للحاج الواحد. الحاسبة تضربها في عدد الحجاج وتعرض الإجمالي للفرد وللمجموعة.",
    },
    {
      question: "هل تشمل الحاسبة الهدي والأضحية؟",
      answer:
        "نعم، يوجد بند منفصل للهدي أو الأضحية يمكنك تعديله حسب نوع الهدي أو عرض الوكالة. الأحكام التفصيلية تُراجع مع جهة علمية مختصة.",
    },
    {
      question: "هل تحوّل الحاسبة بين العملات؟",
      answer:
        "لا. اختر العملة التي تتعامل بها وأدخل الأرقام بها. لا نعرض أسعار صرف لحظية لتجنب أرقام قديمة أو مضللة.",
    },
    {
      question: "هل تشمل الحاسبة تذاكر الطيران من بلدي؟",
      answer:
        "نعم، بند تذاكر الطيران مفتوح لإدخال سعر رحلتك الفعلي ذهابًا وعودة. الحاسبة لا تجلب أسعار طيران تلقائيًا.",
    },
    {
      question: "هل يمكنني حفظ النتيجة أو مشاركتها؟",
      answer:
        "يمكنك نسخ ملخص التقدير أو طباعة الصفحة. البيانات لا تُرسل إلى أي خادم، وكل الحساب يجري في متصفحك.",
    },
  ],
  en: [
    {
      question: "Are the calculator prices official?",
      answer:
        "No. It is an estimation tool based on the numbers you enter. Visa, flight, and accommodation prices vary by country, operator, and season, so verify with your Hajj operator and official sources.",
    },
    {
      question: "Is the cost per pilgrim or for the group?",
      answer:
        "Enter each item per pilgrim. The calculator multiplies by the number of pilgrims and shows both the per-pilgrim and group totals.",
    },
    {
      question: "Does it include Hadi or sacrifice?",
      answer:
        "Yes, there is a separate Hadi/sacrifice line you can edit based on the type or your operator's package. Detailed rulings should be checked with a qualified scholar.",
    },
    {
      question: "Does the calculator convert currencies?",
      answer:
        "No. Choose the currency you actually use and enter amounts in it. We do not show live exchange rates to avoid stale or misleading numbers.",
    },
    {
      question: "Does it include flights from my country?",
      answer:
        "Yes, the flight line is open for your actual return fare. The calculator does not fetch live flight prices.",
    },
    {
      question: "Can I save or share the result?",
      answer:
        "You can copy a summary or print the page. No data is sent to a server; everything runs in your browser.",
    },
  ],
};

export default function HajjCalculatorPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/cost-calculator"
    : "https://adwatak.cloud/en/hajj/cost-calculator";
  const faqs = ar ? FAQS.ar : FAQS.en;
  const steps = ar
    ? [
        { name: "اختر العملة وعدد الحجاج", text: "حدد العملة التي تتعامل بها وعدد الأشخاص في المجموعة." },
        { name: "أدخل تكلفة كل بند", text: "أدخل التكلفة التقديرية للحاج الواحد: التأشيرة، الطيران، السكن، المخيمات، النقل، الطعام، الهدي، وأخرى." },
        { name: "راجع الإجمالي", text: "شاهد الإجمالي للحاج الواحد وللمجموعة، ثم انسخ الملخص أو اطبع الصفحة." },
      ]
    : [
        { name: "Choose currency and pilgrims", text: "Select your currency and the number of people in your group." },
        { name: "Enter each cost", text: "Enter the estimated cost per pilgrim: visa, flights, stays, camps, transport, food, Hadi, and other." },
        { name: "Review the total", text: "See the per-pilgrim and group totals, then copy the summary or print the page." },
      ];

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "حاسبة تكلفة الحج 2027" : "Hajj 2027 Cost Calculator",
          description: ar
            ? "قدّر تكلفة الحج 1448 لكل حاج: التأشيرة، الطيران، السكن، مخيمات منى وعرفات، النقل، الطعام، الهدي، والمصاريف الأخرى."
            : "Estimate Hajj 1448 costs per pilgrim: visa, flights, accommodation, Mina and Arafat camps, transport, food, Hadi, and other expenses.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "حاسبة تكلفة الحج" : "Hajj cost calculator", url: pageUrl },
        ])}
      />
      <StructuredData
        data={howToSchema(
          ar ? "كيفية استخدام حاسبة تكلفة الحج" : "How to use the Hajj cost calculator",
          ar
            ? "حاسبة تقديرية تعمل في المتصفح لحساب تكلفة الحج لكل حاج وللمجموعة."
            : "A browser-based estimator for Hajj costs per pilgrim and for a group.",
          steps,
          "PT2M",
          lang
        )}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "حاسبة تكلفة الحج" : "Hajj cost calculator"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">🧮 {ar ? "أداة تقديرية" : "Estimation tool"}</span>
        <h1>{ar ? "حاسبة تكلفة الحج 2027" : "Hajj 2027 cost calculator"}</h1>
        <p>
          {ar
            ? "قدّر تكلفة الحج 1448 لكل حاج: التأشيرة، الطيران، السكن، مخيمات منى وعرفات، النقل، الطعام، الهدي، وأي مصاريف أخرى. الأرقام قابلة للتعديل وليست أسعارًا رسمية."
            : "Estimate Hajj 1448 costs per pilgrim: visa, flights, accommodation, Mina and Arafat camps, transport, food, Hadi, and other expenses. All amounts are editable estimates, not official prices."}
        </p>
      </header>

      <HajjCostCalculator lang={lang} />

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "ما الذي تشمله الحاسبة؟" : "What does the calculator include?"}</h2>
        <div className="hajj-include-grid">
          {HAJJ_COST_FIELDS.map((field) => (
            <div key={field.key} className="hajj-include-item">
              <span aria-hidden="true">✓</span>
              <div>
                <strong>{ar ? field.ar : field.en}</strong>
                <p>{ar ? field.hintAr : field.hintEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "كيف تحصل على تقدير أدق؟" : "How to get a more accurate estimate"}</h2>
        <ul className="hajj-tips">
          {(ar
            ? [
                "استخدم عرض السعر الفعلي من وكالة الحج بدل الأرقام التقريبية.",
                "أضف هامش أمان 10–15% للطوارئ والمصاريف غير المتوقعة.",
                "افصل بين سكن مكة وسكن المدينة إن كانت الباقة تحدد لكل منهما سعرًا.",
                "راجع ما تشمله الباقة: هل الطعام والنقل والهدي داخل السعر أم منفصلة؟",
                "لو ستسافر مع مجموعة، أدخل التكلفة لكل حاج ثم اضربها في العدد تلقائيًا.",
              ]
            : [
                "Use the actual quote from your Hajj operator instead of rough numbers.",
                "Add a 10–15% buffer for emergencies and unexpected costs.",
                "Separate Makkah and Madinah stays if the package prices them separately.",
                "Check what the package includes: are food, transport, and Hadi included or extra?",
                "For a group, enter the cost per pilgrim and let the calculator multiply it.",
              ]
          ).map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "هل تكلفة الحج ثابتة؟" : "Is the Hajj cost fixed?"}</h2>
        <p>
          {ar
            ? "لا. تتغير التكلفة حسب الدولة، ومستوى السكن، وقربه من الحرم، ونوع الباقة، ووقت الحجز، وعدد الليالي في مكة والمدينة، وخدمات المشاعر. لذلك الحاسبة تعطيك إطارًا للتقدير، وليست بديلًا عن عرض السعر الرسمي."
            : "No. Costs vary by country, accommodation level and distance from the Haram, package type, booking time, nights in Makkah and Madinah, and holy-site services. The calculator gives you a planning framework, not a replacement for an official quote."}
        </p>
        <p>
          {ar
            ? "إذا كنت تخطط للعمرة قبل الحج، جرّب حاسبة العمرة أيضًا، لكن لا تخلط بين تكلفة العمرة وتكلفة الحج لأن المناسك والمدة والتوقيت مختلفة."
            : "If you are planning Umrah before Hajj, try the Umrah calculator too, but do not conflate the two: the rites, duration, and season are different."}
        </p>
      </section>

      <section className="hajj-section">
        <FAQSection faqs={faqs} lang={lang} />
      </section>

      <div className="hajj-share">
        <ShareButtons lang={lang} />
      </div>
    </div>
  );
}
