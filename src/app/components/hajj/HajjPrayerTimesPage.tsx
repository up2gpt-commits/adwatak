import FAQSection from "../FAQSection";
import HajjDeepContent from "./HajjDeepContent";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const LOCATIONS = [
  { key: "mecca", icon: "🕋", ar: "مكة المكرمة", en: "Makkah", descAr: "مواقيت الصلاة في الحرم المكي ومكة.", descEn: "Prayer times in Makkah and the Grand Mosque." },
  { key: "medina", icon: "🕌", ar: "المدينة المنورة", en: "Madinah", descAr: "مواقيت الصلاة في المدينة والمسجد النبوي.", descEn: "Prayer times in Madinah and the Prophet's Mosque." },
  { key: "mina", icon: "⛺", ar: "منى", en: "Mina", descAr: "مواقيت تقريبية لمنى أيام التشريق.", descEn: "Approximate Mina times during Tashreeq." },
  { key: "arafat", icon: "🏔️", ar: "عرفات", en: "Arafat", descAr: "مواقيت تقريبية ليوم عرفة.", descEn: "Approximate Arafah day times." },
  { key: "muzdalifah", icon: "🌙", ar: "مزدلفة", en: "Muzdalifah", descAr: "مواقيت تقريبية للمبيت في مزدلفة.", descEn: "Approximate Muzdalifah overnight times." },
];

const FAQS = {
  ar: [
    {
      question: "هل مواقيت منى وعرفات ومزدلفة دقيقة؟",
      answer:
        "المشاعر قريبة من مكة، لكن المواقيت قد تختلف بدقائق حسب الموقع وطريقة الحساب. استخدمها كتقدير، واتبع إمام المسجد أو مشرف الحملة في الوقت الفعلي.",
    },
    {
      question: "أي طريقة حساب أستخدم؟",
      answer:
        "لمكة والمدينة اختر «أم القرى» عادة. يمكنك تغيير طريقة الحساب من صفحة المواقيت إذا كانت جهتك المحلية تعتمد طريقة أخرى.",
    },
    {
      question: "هل تعمل بدون إنترنت؟",
      answer:
        "نعم، الحساب يجري في متصفحك بعد فتح الصفحة. تحديد الموقع عبر GPS يحتاج إذنًا من المتصفح، لكن اختيار المدينة يعمل بدون GPS.",
    },
    {
      question: "لماذا تختلف المواقيت بين مكة والمدينة؟",
      answer:
        "لأن خطوط الطول والعرض مختلفة، فتحسب زوايا الشمس لكل موقع. الفارق عادة دقائق قليلة، لكنه يظهر في الفجر والمغرب والعشاء.",
    },
    {
      question: "هل هذه المواقيت بديل عن أذان المسجد؟",
      answer:
        "لا. هي أداة مساعدة للتخطيط. الأفضل اتباع أذان المسجد أو إمام الحملة، خصوصًا في المشاعر حيث تكون التنظيمات الميدانية هي المرجع.",
    },
  ],
  en: [
    {
      question: "Are Mina, Arafat, and Muzdalifah times exact?",
      answer:
        "The holy sites are close to Makkah, but times can differ by a few minutes depending on location and calculation method. Use them as an estimate and follow the mosque or your group supervisor in real time.",
    },
    {
      question: "Which calculation method should I use?",
      answer:
        "For Makkah and Madinah, Umm al-Qura is commonly used. You can change the method in the prayer-times page if your local authority follows another convention.",
    },
    {
      question: "Does it work offline?",
      answer:
        "Yes, the calculation runs in your browser after the page loads. GPS needs browser permission, but choosing a city works without GPS.",
    },
    {
      question: "Why do Makkah and Madinah times differ?",
      answer:
        "Because latitude and longitude differ, the sun angles are calculated for each location. The difference is usually a few minutes, visible at Fajr, Maghrib, and Isha.",
    },
    {
      question: "Is this a replacement for the mosque adhan?",
      answer:
        "No. It is a planning aid. Follow the mosque adhan or your group leader, especially in the holy sites where field instructions are the reference.",
    },
  ],
};

export default function HajjPrayerTimesPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/prayer-times"
    : "https://adwatak.cloud/en/hajj/prayer-times";
  const faqs = ar ? FAQS.ar : FAQS.en;

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "مواقيت الصلاة في مكة والمدينة والمشاعر" : "Prayer Times in Makkah, Madinah & the Holy Sites",
          description: ar
            ? "مواقيت الصلاة في مكة المكرمة والمدينة المنورة ومنى وعرفات ومزدلفة، مع روابط مباشرة لأداة المواقيت."
            : "Prayer times for Makkah, Madinah, Mina, Arafat, and Muzdalifah, with direct links to the prayer-time tool.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "مواقيت الصلاة" : "Prayer times", url: pageUrl },
        ])}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "مواقيت الصلاة" : "Prayer times"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">🕐 {ar ? "أداة الحاج اليومية" : "A daily pilgrim tool"}</span>
        <h1>{ar ? "مواقيت الصلاة في مكة والمدينة والمشاعر" : "Prayer times in Makkah, Madinah, and the holy sites"}</h1>
        <p>
          {ar
            ? "افتح مواقيت الصلاة مباشرة لموقعك في مكة أو المدينة أو منى أو عرفات أو مزدلفة، مع عد تنازلي للصلاة القادمة وطرق حساب متعددة."
            : "Open prayer times directly for Makkah, Madinah, Mina, Arafat, or Muzdalifah, with a countdown to the next prayer and multiple calculation methods."}
        </p>
      </header>

      <section className="hajj-section">
        <div className="hajj-tool-grid">
          {LOCATIONS.map((location) => (
            <a
              key={location.key}
              href={`${ar ? "" : "/en"}/tools/prayer-times?city=${location.key}`}
              className="hajj-tool-card"
            >
              <span className="hajj-tool-icon" aria-hidden="true">{location.icon}</span>
              <span className="hajj-tool-title">{ar ? location.ar : location.en}</span>
              <span className="hajj-tool-desc">{ar ? location.descAr : location.descEn}</span>
              <span className="hajj-tool-arrow" aria-hidden="true">{ar ? "افتح المواقيت ←" : "Open prayer times →"}</span>
            </a>
          ))}
        </div>
        <p className="hajj-note">
          {ar
            ? "المواقيت في منى وعرفات ومزدلفة تقديرية لأنها تعتمد على الإحداثيات، وقد تختلف دقائق عن أذان المسجد أو تعليمات الحملة. اتبع الإمام أو المشرف في الميدان."
            : "Times in Mina, Arafat, and Muzdalifah are estimates based on coordinates and may differ by a few minutes from the mosque adhan or your group's instructions. Follow the imam or field supervisor."}
        </p>
      </section>

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "كيف تستخدم الأداة؟" : "How to use the tool"}</h2>
        <ol className="hajj-day-list">
          {(ar
            ? [
                ["اختر الموقع", "اضغط على مكة أو المدينة أو أحد المشاعر لفتح المواقيت مباشرة."],
                ["راجع طريقة الحساب", "لمكة والمدينة اختر أم القرى عادة، ويمكنك تغييرها إذا كانت جهتك تعتمد طريقة أخرى."],
                ["تابع الصلاة القادمة", "تعرض الأداة العد التنازلي للصلاة القادمة والتاريخ الهجري."],
              ]
            : [
                ["Choose a location", "Tap Makkah, Madinah, or one of the holy sites to open the times directly."],
                ["Check the method", "Umm al-Qura is commonly used for Makkah and Madinah; change it if your authority follows another method."],
                ["Follow the next prayer", "The tool shows a countdown to the next prayer and the Hijri date."],
              ]
          ).map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "اتجاه القبلة أيضًا" : "Need the Qibla too?"}</h2>
            <p>
              {ar
                ? "استخدم أداة اتجاه القبلة بالدرجات أو كاميرا الهاتف قبل الصلاة."
                : "Use the Qibla bearing tool or your phone camera before praying."}
            </p>
          </div>
          <div className="hajj-inline-actions">
            <a href={ar ? "/tools/qibla-direction" : "/en/tools/qibla-direction"} className="hajj-btn hajj-btn-gold">
              {ar ? "اتجاه القبلة" : "Qibla direction"}
            </a>
            <a href={ar ? "/hajj/rituals" : "/en/hajj/rituals"} className="hajj-btn hajj-btn-outline">
              {ar ? "قائمة المناسك" : "Rites checklist"}
            </a>
          </div>
        </div>
      </section>

        <HajjDeepContent page="prayer-times" lang={lang} />

      <section className="hajj-section">
        <FAQSection faqs={faqs} lang={lang} />
      </section>

      <div className="hajj-share">
        <ShareButtons lang={lang} />
      </div>
    </div>
  );
}
