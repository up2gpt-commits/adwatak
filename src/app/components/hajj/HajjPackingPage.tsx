import HajjPackingChecklist from "./HajjPackingChecklist";
import FAQSection from "../FAQSection";
import HajjDeepContent from "./HajjDeepContent";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "هل قائمة التجهيزات كافية لكل حاج؟",
      answer:
        "هي نقطة بداية شاملة، لكنها تحتاج تعديلًا حسب الطقس، ومدة الرحلة، ونوع السكن، وتعليمات شركة الطيران، واحتياجاتك الصحية. راجعها مع منظم الحملة قبل السفر.",
    },
    {
      question: "هل يمكنني طباعة القائمة؟",
      answer:
        "نعم، استخدم زر الطباعة. ستُطبع القائمة مع علامات التقدم الحالية، ويمكنك أخذها معك كنسخة ورقية.",
    },
    {
      question: "هل تُحفظ علاماتي؟",
      answer:
        "نعم، في متصفحك فقط باستخدام التخزين المحلي. لا تُرسل إلى أي خادم، ويمكنك إعادة التعيين في أي وقت.",
    },
    {
      question: "ماذا عن الأدوية؟",
      answer:
        "خذ أدويتك الشخصية بكمية تكفي الرحلة مع نسخة من الوصفة، واحملها في الحقيبة اليدوية. هذه القائمة تنظيمية وليست نصيحة طبية؛ استشر طبيبك قبل السفر.",
    },
    {
      question: "هل أحتاج إحرامًا إضافيًا؟",
      answer:
        "للرجال يُنصح بإحرام احتياطي أو ملابس إحرام إضافية لأنها قد تتسخ. للنساء الملابس المحتشمة المريحة هي الأساس، مع مراعاة أحكام الإحرام.",
    },
    {
      question: "هل القائمة مجانية؟",
      answer:
        "نعم، مجانية وتعمل في المتصفح بدون تسجيل. يمكنك استخدامها لأكثر من حاج أو طباعتها للمجموعة.",
    },
  ],
  en: [
    {
      question: "Is the packing list enough for every pilgrim?",
      answer:
        "It is a comprehensive starting point, but adjust it for the weather, trip length, accommodation, airline rules, and your health needs. Review it with your operator before travelling.",
    },
    {
      question: "Can I print the list?",
      answer:
        "Yes, use the print button. The list prints with your current ticks, so you can take a paper copy with you.",
    },
    {
      question: "Are my ticks saved?",
      answer:
        "Yes, in your browser only using local storage. Nothing is sent to a server, and you can reset it at any time.",
    },
    {
      question: "What about medications?",
      answer:
        "Carry your personal medicines for the whole trip with a copy of the prescription, and keep them in your hand luggage. This is an organisational list, not medical advice; consult your doctor before travelling.",
    },
    {
      question: "Do I need spare Ihram?",
      answer:
        "Men are advised to pack spare Ihram garments or extra Ihram clothing because they can get dirty. For women, modest comfortable clothes are the baseline, while observing the Ihram rules.",
    },
    {
      question: "Is the list free?",
      answer:
        "Yes, it is free and works in your browser without signup. You can use it for multiple pilgrims or print it for your group.",
    },
  ],
};

export default function HajjPackingPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/packing-list"
    : "https://adwatak.cloud/en/hajj/packing-list";
  const faqs = ar ? FAQS.ar : FAQS.en;

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "قائمة تجهيزات الحج 1448" : "Hajj 1448 Packing Checklist",
          description: ar
            ? "قائمة تجهيزات الحاج التفاعلية: المستندات، الإحرام، الصحة، المال، العبادة، والمتفرقات، مع حفظ التقدم والطباعة."
            : "An interactive Hajj packing checklist: documents, Ihram, health, money, worship, and extras, with saved progress and printing.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "قائمة التجهيزات" : "Packing checklist", url: pageUrl },
        ])}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "قائمة التجهيزات" : "Packing checklist"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">🎒 {ar ? "قائمة قابلة للطباعة" : "Printable checklist"}</span>
        <h1>{ar ? "قائمة تجهيزات الحج 1448" : "Hajj 2027 packing checklist"}</h1>
        <p>
          {ar
            ? "جهّز حقيبتك دون أن تنسى شيئًا: المستندات، الإحرام، الصحة، المال، العبادة، والمتفرقات. علّم على كل عنصر ويُحفظ تقدمك في متصفحك."
            : "Pack without missing the essentials: documents, Ihram, health, money, worship, and extras. Tick each item and your progress is saved in your browser."}
        </p>
      </header>

      <HajjPackingChecklist lang={lang} />

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "كيف تستخدم القائمة؟" : "How to use the checklist"}</h2>
        <p>
          {ar
            ? "ابدأ بالمستندات والأدوية، ثم الإحرام والملابس، وبعدها الصحة والمتفرقات. راجع القائمة قبل السفر بأسبوع، ثم قبل المغادرة بيوم. استخدم زر الطباعة لنسخة ورقية، أو علّم العناصر على هاتفك."
            : "Start with documents and medicines, then Ihram and clothing, followed by health and extras. Review it a week before travel, then again a day before departure. Print a paper copy or tick items on your phone."}
        </p>
        <p>
          {ar
            ? "القائمة عامة، فعدّلها حسب الطقس في مكة والمدينة، ومدة الإقامة، ونوع السكن، وتعليمات شركة الطيران، وأي احتياجات صحية خاصة. لا تحمل أكثر من اللازم؛ خفف الحقيبة واترك مساحة للهدايا."
            : "The list is general, so adjust it for the weather in Makkah and Madinah, your length of stay, accommodation, airline rules, and any special health needs. Do not overpack; keep the bag light and leave room for gifts."}
        </p>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "رتّب باقي خطتك" : "Plan the rest of your trip"}</h2>
            <p>
              {ar
                ? "راجع المناسك، احسب التكلفة، واعرف مواقيت الصلاة في المشاعر."
                : "Review the rites, estimate your cost, and check prayer times in the holy sites."}
            </p>
          </div>
          <div className="hajj-inline-actions">
            <a href={ar ? "/hajj/rituals" : "/en/hajj/rituals"} className="hajj-btn hajj-btn-gold">
              {ar ? "قائمة المناسك" : "Rites checklist"}
            </a>
            <a href={ar ? "/hajj/cost-calculator" : "/en/hajj/cost-calculator"} className="hajj-btn hajj-btn-outline">
              {ar ? "حاسبة التكلفة" : "Cost calculator"}
            </a>
          </div>
        </div>
      </section>

        <HajjDeepContent page="packing-list" lang={lang} />

      <section className="hajj-section">
        <FAQSection faqs={faqs} lang={lang} />
      </section>

      <div className="hajj-share">
        <ShareButtons lang={lang} />
      </div>
    </div>
  );
}
