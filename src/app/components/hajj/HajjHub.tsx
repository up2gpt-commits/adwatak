import HajjCountdown from "./HajjCountdown";
import HajjDatesTable from "./HajjDatesTable";
import FAQSection from "../FAQSection";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const TOOLS = [
  {
    href: "/hajj/2027-dates",
    icon: "📅",
    ar: "مواعيد الحج 2027",
    en: "Hajj 2027 dates",
    descAr: "العد التنازلي ليوم عرفة وجدول أيام الحج.",
    descEn: "Countdown to Arafah and the full Hajj calendar.",
  },
  {
    href: "/hajj/cost-calculator",
    icon: "🧮",
    ar: "حاسبة تكلفة الحج",
    en: "Hajj cost calculator",
    descAr: "قدّر التأشيرة والطيران والسكن والمشاعر لكل حاج.",
    descEn: "Estimate visa, flights, stays, and camps per pilgrim.",
  },
  {
    href: "/hajj/rituals",
    icon: "📿",
    ar: "مناسك الحج خطوة بخطوة",
    en: "Hajj rites checklist",
    descAr: "قائمة تفاعلية لأيام الحج من 8 إلى 13 ذي الحجة.",
    descEn: "An interactive checklist for the days of Hajj.",
  },
  {
    href: "/hajj/sacrifice-calculator",
    icon: "🐑",
    ar: "حاسبة تكلفة الهدي",
    en: "Hadi cost calculator",
    descAr: "احسب سعر الحصة وتكلفة المشارك للشاة والبقرة والبدنة.",
    descEn: "Estimate cost per share for sheep, cows, and camels.",
  },
  {
    href: "/hajj/packing-list",
    icon: "🎒",
    ar: "قائمة تجهيزات الحج",
    en: "Hajj packing checklist",
    descAr: "قائمة تفاعلية قابلة للطباعة لكل ما تحتاجه في الحقيبة.",
    descEn: "A printable interactive checklist for your bag.",
  },
  {
    href: "/hajj/talbiyah",
    icon: "📿",
    ar: "عداد التلبية",
    en: "Talbiyah counter",
    descAr: "نص التلبية وعداد يحفظ عددك في المتصفح.",
    descEn: "The Talbiyah text with a browser-saved counter.",
  },
  {
    href: "/hajj/pilgrim-card",
    icon: "🪪",
    ar: "بطاقة معلومات الحاج",
    en: "Pilgrim information card",
    descAr: "بطاقة طوارئ قابلة للطباعة باسمك وفندقك ومخيمك.",
    descEn: "A printable emergency card with your hotel and camp.",
  },
  {
    href: "/hajj/prayer-times",
    icon: "🕐",
    ar: "مواقيت الصلاة في المشاعر",
    en: "Prayer times in the holy sites",
    descAr: "مكة والمدينة ومنى وعرفات ومزدلفة.",
    descEn: "Makkah, Madinah, Mina, Arafat, and Muzdalifah.",
  },
  {
    href: "/tools/qibla-direction",
    icon: "🧭",
    ar: "اتجاه القبلة",
    en: "Qibla direction",
    descAr: "اعرف اتجاه القبلة بالدرجات من موقعك.",
    descEn: "Find the Qibla bearing from your location.",
  },
  {
    href: "/tools/umrah-calculator",
    icon: "🕋",
    ar: "حاسبة العمرة",
    en: "Umrah calculator",
    descAr: "قدّر تكاليف العمرة قبل السفر.",
    descEn: "Estimate Umrah costs before you travel.",
  },
  {
    href: "/tools/hijri-converter",
    icon: "🌙",
    ar: "تحويل هجري ميلادي",
    en: "Hijri converter",
    descAr: "حوّل التواريخ بين الهجري والميلادي.",
    descEn: "Convert dates between Hijri and Gregorian.",
  },
];

const FAQS = {
  ar: [
    {
      question: "متى الحج 2027؟",
      answer:
        "الحج 1448 متوقع من 14 إلى 19 مايو 2027، ويوم عرفة متوقع السبت 15 مايو 2027، وعيد الأضحى متوقع الأحد 16 مايو 2027. هذه تواريخ متوقعة حسب تقويم أم القرى وتُؤكد بعد رؤية هلال ذي الحجة.",
    },
    {
      question: "هل مواعيد الحج نهائية؟",
      answer:
        "لا. التواريخ تعتمد على رؤية الهلال والإعلان الرسمي في السعودية، وقد تتغير بيوم. استخدم العد التنازلي كتقدير وتابع الجهات الرسمية قبل حجز السفر.",
    },
    {
      question: "كيف أحسب تكلفة الحج؟",
      answer:
        "استخدم حاسبة تكلفة الحج وأدخل التكلفة التقديرية لكل بند: التأشيرة، الطيران، السكن، المخيمات، النقل، الطعام، الهدي، والمصاريف الأخرى. الحاسبة تجمع التكلفة للحاج الواحد وللمجموعة.",
    },
    {
      question: "ما الفرق بين الحج والعمرة؟",
      answer:
        "الحج له وقت محدد في أشهر الحج ومناسك تشمل الوقوف بعرفة والمبيت في منى ومزدلفة ورمي الجمرات، أما العمرة فيمكن أداؤها في أي وقت وتشمل الإحرام والطواف والسعي والحلق أو التقصير.",
    },
    {
      question: "كم يومًا يستغرق الحج؟",
      answer:
        "مناسك الحج الأساسية تبدأ في 8 ذي الحجة وتنتهي في 12 أو 13 ذي الحجة، أي نحو 5 إلى 6 أيام داخل المشاعر. أما مدة الرحلة كاملة فتعتمد على بلدك وباقة السفر.",
    },
    {
      question: "هل أدوات موسم الحج مجانية؟",
      answer:
        "نعم. العد التنازلي وحاسبة التكلفة والصفحات المرتبطة تعمل مجانًا في المتصفح، بدون تسجيل، ويمكنك استخدامها لأكثر من حاج.",
    },
    {
      question: "هل هذه الأدوات بديل عن الجهات الرسمية؟",
      answer:
        "لا. الأدوات تساعدك على التخطيط والتقدير فقط. تحقق دائمًا من متطلبات التأشيرة والتسجيل والأسعار عبر الجهات الرسمية ووكالة الحج المعتمدة.",
    },
  ],
  en: [
    {
      question: "When is Hajj 2027?",
      answer:
        "Hajj 1448 is expected from 14 to 19 May 2027. Arafah is expected on Saturday 15 May 2027, and Eid al-Adha on Sunday 16 May 2027. These are expected dates based on the Umm al-Qura calendar and are confirmed after the Dhul-Hijjah moon sighting.",
    },
    {
      question: "Are the Hajj dates final?",
      answer:
        "No. The dates depend on the moon sighting and the official announcement in Saudi Arabia and may shift by a day. Use the countdown as an estimate and follow official sources before booking travel.",
    },
    {
      question: "How do I calculate my Hajj cost?",
      answer:
        "Use the Hajj cost calculator and enter an estimate for each item: visa, flights, accommodation, camps, transport, food, Hadi, and other expenses. It totals the cost per pilgrim and for your group.",
    },
    {
      question: "What is the difference between Hajj and Umrah?",
      answer:
        "Hajj is performed at a specific time in the Hajj months and includes standing at Arafah, staying in Mina and Muzdalifah, and throwing the Jamarat. Umrah can be performed at any time and includes Ihram, Tawaf, Sa'i, and shaving or trimming.",
    },
    {
      question: "How many days does Hajj take?",
      answer:
        "The core Hajj rites run from 8 Dhul-Hijjah to 12 or 13 Dhul-Hijjah, about 5 to 6 days in the holy sites. The full trip duration depends on your country and travel package.",
    },
    {
      question: "Are the Hajj season tools free?",
      answer:
        "Yes. The countdown, cost calculator, and related pages are free, work in your browser, require no signup, and can be used for multiple pilgrims.",
    },
    {
      question: "Do these tools replace official authorities?",
      answer:
        "No. They help with planning and estimation only. Always verify visa, registration, and pricing requirements with official authorities and your approved Hajj operator.",
    },
  ],
};

export default function HajjHub({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj";
  const faqs = ar ? FAQS.ar : FAQS.en;

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "موسم الحج 1448 — أدوات الحاج 2027" : "Hajj 2027 Season — Pilgrim Tools",
          description: ar
            ? "أدوات موسم الحج 1448: مواعيد الحج 2027، حاسبة تكلفة الحج، مواقيت الصلاة، واتجاه القبلة."
            : "Hajj 2027 tools: dates, cost calculator, prayer times, and Qibla direction.",
          inLanguage: lang,
          isPartOf: {
            "@type": "WebSite",
            name: "أدواتك — Adwatak",
            url: "https://adwatak.cloud/",
          },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: pageUrl },
        ])}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "موسم الحج 1448" : "Hajj 2027"}</span>
      </nav>

      <section className="hajj-hub-hero">
        <div className="hajj-hub-copy">
          <span className="hajj-eyebrow">🕋 {ar ? "موسم الحج 1448" : "Hajj 1448 season"}</span>
          <h1>
            {ar ? (
              <>كل اللي محتاجه للحج <span className="hajj-gold">في مكان واحد</span></>
            ) : (
              <>Everything you need for Hajj <span className="hajj-gold">in one place</span></>
            )}
          </h1>
          <p>
            {ar
              ? "مواعيد الحج 2027، حاسبة تكلفة الحج، وأدوات الحاج اليومية — بتقديرات واضحة ومصادر للمراجعة."
              : "Hajj 2027 dates, a cost calculator, and daily pilgrim tools — with clear estimates and sources to verify."}
          </p>
          <div className="hajj-hero-actions">
            <a href={ar ? "/hajj/2027-dates" : "/en/hajj/2027-dates"} className="hajj-btn hajj-btn-gold">
              {ar ? "مواعيد الحج 2027" : "Hajj 2027 dates"}
            </a>
            <a href={ar ? "/hajj/cost-calculator" : "/en/hajj/cost-calculator"} className="hajj-btn hajj-btn-outline">
              {ar ? "احسب تكلفتك" : "Calculate your cost"}
            </a>
          </div>
          <p className="hajj-hero-note">
            {ar
              ? "التواريخ متوقعة: 14–19 مايو 2027، ويوم عرفة 15 مايو. تُؤكد بعد رؤية الهلال."
              : "Expected dates: 14–19 May 2027, with Arafah on 15 May. Confirmed after the moon sighting."}
          </p>
        </div>
        <div className="hajj-hub-count">
          <HajjCountdown lang={lang} />
        </div>
      </section>

      <section className="hajj-section">
        <div className="hajj-section-head">
          <h2>{ar ? "أهم تواريخ الحج 1448" : "Key Hajj 1448 dates"}</h2>
          <a href={ar ? "/hajj/2027-dates" : "/en/hajj/2027-dates"} className="hajj-text-link">
            {ar ? "التفاصيل والعد التنازلي ←" : "Details and countdown →"}
          </a>
        </div>
        <HajjDatesTable lang={lang} />
      </section>

      <section className="hajj-section">
        <div className="hajj-section-head">
          <h2>{ar ? "أدوات الحاج" : "Pilgrim tools"}</h2>
        </div>
        <div className="hajj-tool-grid">
          {TOOLS.map((tool) => (
            <a key={tool.href} href={ar ? tool.href : `/en${tool.href}`} className="hajj-tool-card">
              <span className="hajj-tool-icon" aria-hidden="true">{tool.icon}</span>
              <span className="hajj-tool-title">{ar ? tool.ar : tool.en}</span>
              <span className="hajj-tool-desc">{ar ? tool.descAr : tool.descEn}</span>
              <span className="hajj-tool-arrow" aria-hidden="true">{ar ? "←" : "→"}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="hajj-section">
        <div className="hajj-section-head">
          <h2>{ar ? "خطة استعداد من الآن" : "A preparation plan from now"}</h2>
        </div>
        <div className="hajj-plan-grid">
          {[
            {
              n: "01",
              ar: "راجع المتطلبات",
              en: "Check requirements",
              arDesc: "تأكد من متطلبات التأشيرة والتسجيل واللقاحات عبر الجهات الرسمية.",
              enDesc: "Verify visa, registration, and vaccination requirements with official sources.",
            },
            {
              n: "02",
              ar: "حدد الميزانية",
              en: "Set a budget",
              arDesc: "قدّر التأشيرة والطيران والسكن والمشاعر باستخدام حاسبة التكلفة.",
              enDesc: "Estimate visa, flights, stays, and camps with the cost calculator.",
            },
            {
              n: "03",
              ar: "جهّز المستندات",
              en: "Prepare documents",
              arDesc: "جواز سفر ساري، صور، تأشيرة، تأمين، وأي مستندات يطلبها المنظم.",
              enDesc: "Valid passport, photos, visa, insurance, and any documents your operator requires.",
            },
            {
              n: "04",
              ar: "استعد للمناسك",
              en: "Prepare for the rites",
              arDesc: "راجع المناسك، واختبر أدوات القبلة والمواقيت قبل السفر.",
              enDesc: "Review the rites and test the Qibla and prayer-time tools before you travel.",
            },
          ].map((step) => (
            <div key={step.n} className="hajj-plan-card">
              <span className="hajj-plan-num">{step.n}</span>
              <h3>{ar ? step.ar : step.en}</h3>
              <p>{ar ? step.arDesc : step.enDesc}</p>
            </div>
          ))}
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
