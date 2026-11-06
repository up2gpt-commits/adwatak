import HajjCountdown from "./HajjCountdown";
import HajjDatesTable from "./HajjDatesTable";
import FAQSection from "../FAQSection";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "متى يبدأ الحج 2027؟",
      answer:
        "الحج 1448 متوقع أن يبدأ في 14 مايو 2027 (8 ذو الحجة)، ويوم عرفة متوقع 15 مايو 2027 (9 ذو الحجة)، وعيد الأضحى متوقع 16 مايو 2027 (10 ذو الحجة).",
    },
    {
      question: "هل تاريخ يوم عرفة مؤكد؟",
      answer:
        "لا، التاريخ متوقع حسب تقويم أم القرى ويُؤكد بعد رؤية هلال ذي الحجة والإعلان الرسمي في السعودية. قد يتغير بيوم واحد.",
    },
    {
      question: "كم يومًا يستغرق الحج؟",
      answer:
        "مناسك الحج الأساسية تبدأ في 8 ذي الحجة وتنتهي في 12 أو 13 ذي الحجة، أي نحو 5–6 أيام داخل المشاعر. مدة الرحلة الكاملة تعتمد على بلدك وباقة السفر.",
    },
    {
      question: "ما هي أيام التشريق؟",
      answer:
        "أيام التشريق هي 11 و12 و13 ذي الحجة، وهي أيام المبيت في منى ورمي الجمرات. من تعجّل يمكنه الخروج في 12 ذي الحجة قبل الغروب.",
    },
    {
      question: "هل يمكن الاعتماد على العد التنازلي في حجز السفر؟",
      answer:
        "استخدمه كتقدير للتخطيط فقط. احجز السفر والتأشيرة عبر القنوات الرسمية وتابع إعلان موعد الحج النهائي قبل تثبيت التواريخ.",
    },
    {
      question: "أين أجد أدوات الحاج؟",
      answer:
        "في صفحة موسم الحج 1448 ستجد حاسبة تكلفة الحج ومواقيت الصلاة واتجاه القبلة وأدوات مساعدة أخرى.",
    },
  ],
  en: [
    {
      question: "When does Hajj 2027 begin?",
      answer:
        "Hajj 1448 is expected to begin on 14 May 2027 (8 Dhul-Hijjah). Arafah is expected on 15 May 2027 (9 Dhul-Hijjah), and Eid al-Adha on 16 May 2027 (10 Dhul-Hijjah).",
    },
    {
      question: "Is the Arafah date confirmed?",
      answer:
        "No. The date is expected based on the Umm al-Qura calendar and is confirmed after the Dhul-Hijjah moon sighting and the official announcement in Saudi Arabia. It may shift by one day.",
    },
    {
      question: "How many days does Hajj take?",
      answer:
        "The core rites run from 8 Dhul-Hijjah to 12 or 13 Dhul-Hijjah, about 5–6 days in the holy sites. The full trip duration depends on your country and package.",
    },
    {
      question: "What are the days of Tashreeq?",
      answer:
        "The days of Tashreeq are 11, 12, and 13 Dhul-Hijjah, when pilgrims stay in Mina and throw the Jamarat. Those leaving early may depart on 12 Dhul-Hijjah before sunset.",
    },
    {
      question: "Can I rely on the countdown to book travel?",
      answer:
        "Use it as a planning estimate only. Book travel and visas through official channels and follow the final Hajj date announcement before locking in dates.",
    },
    {
      question: "Where can I find pilgrim tools?",
      answer:
        "The Hajj 2027 season page includes the Hajj cost calculator, prayer times, Qibla direction, and other helpful tools.",
    },
  ],
};

export default function HajjDatesPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/2027-dates"
    : "https://adwatak.cloud/en/hajj/2027-dates";
  const faqs = ar ? FAQS.ar : FAQS.en;

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "مواعيد الحج 2027 — العد التنازلي ليوم عرفة" : "Hajj 2027 Dates — Countdown to Arafah",
          description: ar
            ? "مواعيد الحج 1448 المتوقعة، العد التنازلي ليوم عرفة، وجدول أيام الحج من 8 إلى 13 ذي الحجة."
            : "Expected Hajj 1448 dates, a countdown to Arafah, and the Hajj calendar from 8 to 13 Dhul-Hijjah.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "مواعيد الحج 2027" : "Hajj 2027 dates", url: pageUrl },
        ])}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "مواعيد الحج 2027" : "Hajj 2027 dates"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">🕋 {ar ? "الحج 1448 / 2027" : "Hajj 1448 / 2027"}</span>
        <h1>{ar ? "مواعيد الحج 2027 والعد التنازلي ليوم عرفة" : "Hajj 2027 dates and the countdown to Arafah"}</h1>
        <p>
          {ar
            ? "التواريخ المتوقعة للحج 1448، وجدول أيام الحج، وعد تنازلي ليوم عرفة. التواريخ تُؤكد بعد رؤية هلال ذي الحجة."
            : "Expected Hajj 1448 dates, the daily Hajj calendar, and a countdown to Arafah. Dates are confirmed after the Dhul-Hijjah moon sighting."}
        </p>
      </header>

      <section className="hajj-countdown-panel">
        <HajjCountdown lang={lang} />
      </section>

      <section className="hajj-section">
        <div className="hajj-section-head">
          <h2>{ar ? "جدول أيام الحج 1448" : "Hajj 1448 daily calendar"}</h2>
        </div>
        <HajjDatesTable lang={lang} />
        <p className="hajj-note">
          {ar
            ? "التواريخ متوقعة حسب تقويم أم القرى وقد تتغير بيوم واحد بعد الإعلان الرسمي. راجع الجهات الرسمية قبل حجز السفر."
            : "Dates are expected based on the Umm al-Qura calendar and may shift by one day after the official announcement. Verify with official sources before booking."}
        </p>
      </section>

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "كيف تتحدد مواعيد الحج؟" : "How are the Hajj dates determined?"}</h2>
        <p>
          {ar
            ? "تعتمد مواعيد الحج على التقويم الهجري، وتحديد بداية شهر ذي الحجة يعتمد على رؤية الهلال في السعودية. لهذا تظهر التواريخ المتوقعة في التقويم أولًا، ثم تُعلن الجهات الرسمية التاريخ النهائي. الفارق قد يكون يومًا واحدًا، ولذلك نعرض التواريخ مع تنويه واضح."
            : "Hajj dates follow the Hijri calendar, and the start of Dhul-Hijjah is determined by the moon sighting in Saudi Arabia. Calendar dates are therefore shown as expected first, then officially confirmed. The difference can be one day, so we label every date as provisional."}
        </p>
        <p>
          {ar
            ? "الحج يبدأ فعليًا في 8 ذي الحجة (يوم التروية) وينتهي في 12 أو 13 ذي الحجة. يوم عرفة هو 9 ذي الحجة، وهو أهم يوم في المناسك، وعيد الأضحى هو 10 ذي الحجة."
            : "Hajj begins on 8 Dhul-Hijjah (the Day of Tarwiyah) and ends on 12 or 13 Dhul-Hijjah. Arafah is 9 Dhul-Hijjah, the central day of the rites, and Eid al-Adha is 10 Dhul-Hijjah."}
        </p>
      </section>

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "ماذا يحدث في كل يوم؟" : "What happens on each day?"}</h2>
        <ul className="hajj-day-list">
          {(ar
            ? [
                ["8 ذو الحجة — يوم التروية", "يتوجه الحجاج إلى منى ويبيتون فيها استعدادًا ليوم عرفة."],
                ["9 ذو الحجة — يوم عرفة", "الوقوف بعرفة هو أهم أركان الحج، ثم التوجه إلى مزدلفة بعد الغروب."],
                ["10 ذو الحجة — يوم النحر", "عيد الأضحى، ورمي جمرة العقبة، والهدي، والحلق أو التقصير، وطواف الإفاضة."],
                ["11–13 ذو الحجة — التشريق", "المبيت في منى ورمي الجمرات، ولمن تعجّل الخروج في 12 ذي الحجة قبل الغروب."],
              ]
            : [
                ["8 Dhul-Hijjah — Tarwiyah", "Pilgrims travel to Mina and spend the day preparing for Arafah."],
                ["9 Dhul-Hijjah — Arafah", "Standing at Arafah is the central rite of Hajj, followed by Muzdalifah after sunset."],
                ["10 Dhul-Hijjah — Day of Sacrifice", "Eid al-Adha, Jamarat al-Aqabah, Hadi, shaving or trimming, and Tawaf al-Ifadah."],
                ["11–13 Dhul-Hijjah — Tashreeq", "Staying in Mina and throwing the Jamarat; those leaving early depart on 12 Dhul-Hijjah before sunset."],
              ]
          ).map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "جاهز تحسب تكلفة الحج؟" : "Ready to estimate your Hajj cost?"}</h2>
            <p>
              {ar
                ? "استخدم الحاسبة لتقدير التأشيرة والطيران والسكن والمشاعر لكل حاج."
                : "Use the calculator to estimate visa, flights, accommodation, and camps per pilgrim."}
            </p>
          </div>
          <a href={ar ? "/hajj/cost-calculator" : "/en/hajj/cost-calculator"} className="hajj-btn hajj-btn-gold">
            {ar ? "افتح حاسبة التكلفة" : "Open the cost calculator"}
          </a>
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
