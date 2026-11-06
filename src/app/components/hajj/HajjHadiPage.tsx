import HajjHadiCalculator from "./HajjHadiCalculator";
import FAQSection from "../FAQSection";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema, howToSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "هل الحاسبة فتوى شرعية؟",
      answer:
        "لا. هي حاسبة تكلفة فقط. نوع الهدي ووجوبه وحكم من تركه تُراجع مع جهة علمية موثوقة، وتكلفة الذبح والتوزيع تُراجع مع المورد أو المنظم.",
    },
    {
      question: "كم حصة في البقرة أو البدنة؟",
      answer:
        "على المشهور تُجزئ البقرة أو البدنة عن سبعة. الحاسبة تستخدم سبع حصص لكل بقرة أو بدنة، مع تنويه أن التفصيل الشرعي يُراجع مع أهل العلم.",
    },
    {
      question: "هل السعر يشمل الذبح والتوزيع؟",
      answer:
        "لا افتراضيًا. السعر الذي تدخله هو سعر الحيوان فقط. أضف تكلفة الذبح والتوزيع والنقل إن كانت منفصلة، أو أدخل السعر الإجمالي إن كان المورد يشمله.",
    },
    {
      question: "هل تصلح الحاسبة للأضحية أو العقيقة؟",
      answer:
        "لا. هذه الحاسبة للهدي في الحج. الأضحية والعقيقة لهما أحكام وتوقيت مختلفان، ولا تخلط بينها في التقدير أو النية.",
    },
    {
      question: "ماذا لو كان عدد الحجاج أكبر من الحصص؟",
      answer:
        "ستظهر لك تنبيهًا. زد عدد الحيوانات حتى تكفي الحصص، أو راجع توزيع الحصص مع المنظم. الحاسبة لا تحكم على صحة التوزيع شرعًا.",
    },
    {
      question: "هل بياناتي محفوظة؟",
      answer:
        "لا. الحساب يجري في متصفحك، ولا نرسل الأرقام إلى أي خادم. يمكنك نسخ الملخص أو طباعة الصفحة.",
    },
  ],
  en: [
    {
      question: "Is this calculator a fatwa?",
      answer:
        "No. It is a cost estimator only. The type and obligation of Hadi, and the ruling if it is missed, should be checked with a qualified scholar. Slaughter and distribution costs should be checked with your supplier or operator.",
    },
    {
      question: "How many shares are in a cow or camel?",
      answer:
        "Commonly, a cow or camel suffices for seven shares. The calculator uses seven shares per animal, with a note to verify the detailed rulings with a scholar.",
    },
    {
      question: "Does the price include slaughter and distribution?",
      answer:
        "Not by default. The price you enter is the animal price only. Add slaughter, distribution, and transport if separate, or enter the all-in supplier price.",
    },
    {
      question: "Can I use it for Udhiyah or Aqeeqah?",
      answer:
        "No. This calculator is for Hajj Hadi. Udhiyah and Aqeeqah have different rulings and timings; do not mix them in your estimate or intention.",
    },
    {
      question: "What if pilgrims exceed the shares?",
      answer:
        "The calculator shows a warning. Add animals so the shares cover the group, or review the allocation with your operator. It does not rule on the validity of the allocation.",
    },
    {
      question: "Is my data saved?",
      answer:
        "No. The calculation runs in your browser and no numbers are sent to a server. You can copy the summary or print the page.",
    },
  ],
};

export default function HajjHadiPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/sacrifice-calculator"
    : "https://adwatak.cloud/en/hajj/sacrifice-calculator";
  const faqs = ar ? FAQS.ar : FAQS.en;
  const steps = ar
    ? [
        { name: "اختر نوع الهدي", text: "شاة أو ماعز بحصة واحدة، أو بقرة/بدنة بسبع حصص على المشهور." },
        { name: "أدخل السعر والعدد", text: "أدخل سعر الحيوان وعدد الحيوانات وعدد الحجاج المشاركين." },
        { name: "راجع التكلفة", text: "شاهد الإجمالي وتكلفة الحصة وتكلفة المشارك، وتأكد من كفاية الحصص." },
      ]
    : [
        { name: "Choose the animal", text: "A sheep or goat is one share; a cow or camel is commonly seven shares." },
        { name: "Enter price and counts", text: "Enter the animal price, number of animals, and number of pilgrims sharing." },
        { name: "Review the cost", text: "See the total, cost per share, and per pilgrim, and check that shares cover the group." },
      ];

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "حاسبة تكلفة الهدي 1448" : "Hadi Cost Calculator 1448",
          description: ar
            ? "قدّر تكلفة الهدي في الحج وتكلفة الحصة لكل مشارك للشاة والبقرة والبدنة، بعملات متعددة."
            : "Estimate Hajj Hadi costs and the cost per share for sheep, cows, and camels in multiple currencies.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "حاسبة الهدي" : "Hadi calculator", url: pageUrl },
        ])}
      />
      <StructuredData
        data={howToSchema(
          ar ? "كيفية حساب تكلفة الهدي" : "How to estimate Hadi cost",
          ar
            ? "حاسبة تقديرية لتكلفة الهدي وتوزيع الحصص بين الحجاج."
            : "An estimator for Hadi cost and share allocation among pilgrims.",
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
        <span aria-current="page">{ar ? "حاسبة الهدي" : "Hadi calculator"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">🐑 {ar ? "تقدير التكلفة" : "Cost estimate"}</span>
        <h1>{ar ? "حاسبة تكلفة الهدي 1448" : "Hadi cost calculator 1448"}</h1>
        <p>
          {ar
            ? "قدّر سعر الهدي وتكلفة الحصة لكل مشارك: شاة أو ماعز بحصة واحدة، وبقرة أو بدنة بسبع حصص على المشهور. الحاسبة للتكلفة فقط وليست فتوى."
            : "Estimate the Hadi price and cost per share: a sheep or goat is one share, while a cow or camel is commonly seven shares. This is a cost tool, not a fatwa."}
        </p>
      </header>

      <HajjHadiCalculator lang={lang} />

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "كيف تعمل الحاسبة؟" : "How the calculator works"}</h2>
        <p>
          {ar
            ? "أدخل سعر الحيوان الواحد، وعدد الحيوانات، وعدد الحجاج الذين ستوزع عليهم التكلفة. الحاسبة تحسب إجمالي الحصص وتكلفة الحصة الواحدة وتكلفة المشارك الواحد. إذا زاد عدد الحجاج عن الحصص ستظهر لك تنبيهًا بضرورة زيادة الحيوانات أو مراجعة التوزيع."
            : "Enter the price per animal, the number of animals, and the number of pilgrims sharing the cost. The calculator works out total shares, cost per share, and cost per pilgrim. If pilgrims exceed the shares, it warns you to add animals or review the allocation."}
        </p>
        <p>
          {ar
            ? "السعر الافتراضي هو سعر الحيوان فقط. إذا كان الذبح والتوزيع والنقل منفصلة، أضفها إلى تقديرك أو أدخل السعر الإجمالي الذي يقدمه المورد."
            : "By default, the price is for the animal only. If slaughter, distribution, and transport are separate, add them to your estimate or enter the all-in supplier price."}
        </p>
      </section>

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "ملاحظات قبل استخدام الأرقام" : "Before you use the numbers"}</h2>
        <ul className="hajj-tips">
          {(ar
            ? [
                "تأكد من نوع الهدي المطلوب لحالتك (تمتع، قران، أو غير ذلك) مع جهة علمية.",
                "راجع هل السعر يشمل الذبح والتوزيع والتغليف والنقل.",
                "لا تخلط بين الهدي والأضحية أو العقيقة؛ لكل منها حكم وتوقيت.",
                "احتفظ بإيصال المورد أو المنظم للمراجعة.",
                "إذا كان عدد الحجاج أكبر من الحصص، لا توزع التكلفة على الجميع دون مراجعة.",
              ]
            : [
                "Confirm the type of Hadi required for your case (Tamattu, Qiran, or other) with a qualified scholar.",
                "Check whether the price includes slaughter, distribution, packaging, and transport.",
                "Do not mix Hadi with Udhiyah or Aqeeqah; each has its own ruling and timing.",
                "Keep the supplier or operator receipt for review.",
                "If pilgrims exceed the shares, do not split the cost across everyone without checking.",
              ]
          ).map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "رتّب باقي تكاليف الحج" : "Plan the rest of your Hajj costs"}</h2>
            <p>
              {ar
                ? "استخدم حاسبة تكلفة الحج الكاملة للتأشيرة والطيران والسكن والمشاعر."
                : "Use the full Hajj cost calculator for visa, flights, stays, and camps."}
            </p>
          </div>
          <div className="hajj-inline-actions">
            <a href={ar ? "/hajj/cost-calculator" : "/en/hajj/cost-calculator"} className="hajj-btn hajj-btn-gold">
              {ar ? "حاسبة التكلفة الكاملة" : "Full cost calculator"}
            </a>
            <a href={ar ? "/hajj/rituals" : "/en/hajj/rituals"} className="hajj-btn hajj-btn-outline">
              {ar ? "قائمة المناسك" : "Rites checklist"}
            </a>
          </div>
        </div>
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
