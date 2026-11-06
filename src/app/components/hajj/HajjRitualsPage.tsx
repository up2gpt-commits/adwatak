import HajjRitualsChecklist from "./HajjRitualsChecklist";
import FAQSection from "../FAQSection";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema, howToSchema } from "../StructuredData";
import { HAJJ_RITUALS, type HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "هل ترتيب المناسك في القائمة ملزم؟",
      answer:
        "القائمة تعرض الترتيب العام ليوميات الحج من 8 إلى 13 ذي الحجة. بعض التفاصيل تختلف حسب نوع النسك (تمتع، قران، إفراد) وحالة الحاج، فراجع جهة علمية موثوقة أو منظم الحملة قبل الاعتماد عليها.",
    },
    {
      question: "ماذا أفعل إذا نسيت خطوة؟",
      answer:
        "لا تعتمد على قائمة تفاعلية وحدها في حالة ترك خطوة أو نسيانها. اسأل جهة علمية أو مشرف الحملة فورًا؛ فبعض الحالات فيها فدية أو إعادة، والتفصيل يختلف بحسب الخطوة والنسك.",
    },
    {
      question: "هل المبيت في منى ومزدلفة إلزامي؟",
      answer:
        "المبيت في منى ومزدلفة من أعمال الحج التي لها تفصيل وأعذار. القائمة تذكّر بهما، لكنها لا تحكم على صحة الحج أو وجوب الفدية؛ راجع التفصيل الشرعي.",
    },
    {
      question: "متى يكون طواف الإفاضة؟",
      answer:
        "طواف الإفاضة من أعمال يوم النحر أو ما بعده، ويمكن تأخيره حسب البرنامج والتفصيل الشرعي. لا تنسَ أن السعي قد يكون مطلوبًا لحالتك، فراجع منظم الحملة.",
    },
    {
      question: "هل تُحفظ علامات القائمة؟",
      answer:
        "نعم، تُحفظ علاماتك في متصفحك فقط باستخدام التخزين المحلي، ولا تُرسل إلى أي خادم. يمكنك إعادة التعيين أو الطباعة في أي وقت.",
    },
    {
      question: "هل هذه القائمة فتوى؟",
      answer:
        "لا. هي أداة تنظيمية عامة للتذكير بترتيب الأيام، وليست بديلًا عن سؤال أهل العلم أو تعليمات منظم الحملة الرسمي.",
    },
  ],
  en: [
    {
      question: "Is the checklist order binding?",
      answer:
        "The checklist shows the general day-by-day order from 8 to 13 Dhul-Hijjah. Some details differ by type of Hajj (Tamattu, Qiran, Ifrad) and personal circumstances, so check with a qualified scholar or your operator before relying on it.",
    },
    {
      question: "What if I miss a step?",
      answer:
        "Do not rely on an interactive checklist alone if a step is missed. Ask a qualified scholar or your group supervisor immediately; some cases involve a sacrifice or repeating a rite, and the details depend on the step and the type of Hajj.",
    },
    {
      question: "Are the Mina and Muzdalifah stays obligatory?",
      answer:
        "Staying in Mina and Muzdalifah are Hajj rites with detailed rules and excuses. The checklist reminds you of them but does not rule on validity or expiation; check the detailed guidance.",
    },
    {
      question: "When is Tawaf al-Ifadah?",
      answer:
        "Tawaf al-Ifadah is performed on the Day of Sacrifice or afterwards and may be delayed according to your itinerary and the detailed rulings. Sa'i may also be required for your case, so confirm with your operator.",
    },
    {
      question: "Are the checklist ticks saved?",
      answer:
        "Yes, your ticks are saved in your browser only using local storage and are not sent to any server. You can reset or print the checklist at any time.",
    },
    {
      question: "Is this checklist a fatwa?",
      answer:
        "No. It is a general organisational tool to remind you of the daily order, not a substitute for asking a qualified scholar or following your official operator's guidance.",
    },
  ],
};

export default function HajjRitualsPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/rituals"
    : "https://adwatak.cloud/en/hajj/rituals";
  const faqs = ar ? FAQS.ar : FAQS.en;
  const steps = ar
    ? HAJJ_RITUALS.map((day) => ({
        name: `اليوم ${day.day} — ${day.ar}`,
        text: day.steps.map((step) => step.ar).join("، "),
      }))
    : HAJJ_RITUALS.map((day) => ({
        name: `Day ${day.day} — ${day.en}`,
        text: day.steps.map((step) => step.en).join(", "),
      }));

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "مناسك الحج خطوة بخطوة — قائمة تفاعلية 1448" : "Hajj Rites Step by Step — Interactive Checklist 1448",
          description: ar
            ? "قائمة تفاعلية لمناسك الحج من 8 إلى 13 ذي الحجة، مع حفظ التقدم والطباعة وروابط الأدوات."
            : "An interactive Hajj rites checklist from 8 to 13 Dhul-Hijjah, with saved progress, printing, and related tools.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "مناسك الحج" : "Hajj rites", url: pageUrl },
        ])}
      />
      <StructuredData
        data={howToSchema(
          ar ? "مناسك الحج خطوة بخطوة" : "Hajj rites step by step",
          ar
            ? "قائمة عامة لأيام الحج من 8 إلى 13 ذي الحجة مع خطوات كل يوم."
            : "A general checklist for the days of Hajj from 8 to 13 Dhul-Hijjah with daily steps.",
          steps,
          "PT6D",
          lang
        )}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "مناسك الحج" : "Hajj rites"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">📿 {ar ? "قائمة تفاعلية" : "Interactive checklist"}</span>
        <h1>{ar ? "مناسك الحج خطوة بخطوة — 1448" : "Hajj rites step by step — 1448"}</h1>
        <p>
          {ar
            ? "تابع أيام الحج من 8 إلى 13 ذي الحجة، وعلّم على كل خطوة أنجزتها. القائمة للتذكير والتنظيم، وليست فتوى."
            : "Follow the days of Hajj from 8 to 13 Dhul-Hijjah and tick each step as you complete it. This is an organisational checklist, not a fatwa."}
        </p>
        <p className="hajj-head-note">
          {ar
            ? "قبل الاعتماد على أي خطوة: راجع جهة علمية موثوقة أو منظم الحملة، خصوصًا في حالات النسيان أو الأعذار."
            : "Before relying on any step, check with a qualified scholar or your operator, especially for missed steps or excuses."}
        </p>
      </header>

      <HajjRitualsChecklist lang={lang} />

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "كيف تستخدم القائمة؟" : "How to use the checklist"}</h2>
        <p>
          {ar
            ? "ابدأ من يوم التروية (8 ذو الحجة) وعلّم على كل خطوة بعد إنجازها. التقدم محفوظ في متصفحك، ويمكنك العودة للقائمة في أي وقت أو طباعتها. لا تعتمد على القائمة وحدها في الأحكام؛ استخدمها كتذكير يومي بجانب تعليمات منظم الحملة."
            : "Start with the Day of Tarwiyah (8 Dhul-Hijjah) and tick each step after completing it. Progress is saved in your browser, and you can return to the checklist or print it at any time. Do not use it as your only source for rulings; keep it as a daily reminder alongside your operator's guidance."}
        </p>
        <p>
          {ar
            ? "إذا كنت متمتعًا أو قارنًا، فقد تختلف بعض الخطوات مثل الهدي. وإذا تركت خطوة أو واجهت عذرًا، اسأل جهة علمية قبل أن تتصرف؛ القائمة لا تحكم على صحة الحج."
            : "If you are performing Tamattu or Qiran, some steps such as Hadi may differ. If you miss a step or have an excuse, ask a qualified scholar before acting; the checklist does not rule on the validity of Hajj."}
        </p>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "جهّز باقي خطتك" : "Plan the rest of your trip"}</h2>
            <p>
              {ar
                ? "احسب تكلفة الحج، راجع المواعيد، واستخدم أدوات القبلة والمواقيت."
                : "Estimate your Hajj cost, review the dates, and use the Qibla and prayer-time tools."}
            </p>
          </div>
          <div className="hajj-inline-actions">
            <a href={ar ? "/hajj/cost-calculator" : "/en/hajj/cost-calculator"} className="hajj-btn hajj-btn-gold">
              {ar ? "حاسبة التكلفة" : "Cost calculator"}
            </a>
            <a href={ar ? "/hajj/2027-dates" : "/en/hajj/2027-dates"} className="hajj-btn hajj-btn-outline">
              {ar ? "المواعيد" : "Dates"}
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
