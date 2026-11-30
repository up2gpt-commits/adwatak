import TalbiyahCounter from "./TalbiyahCounter";
import FAQSection from "../FAQSection";
import HajjDeepContent from "./HajjDeepContent";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "ما هي التلبية؟",
      answer:
        "التلبية هي قول «لبيك اللهم لبيك...» وهي شعار الحج، يقولها المحرم في طريقه إلى الحج ويستمر في التلبية حتى يبدأ أعمال الحج المحددة شرعًا.",
    },
    {
      question: "هل العداد بديل عن التلبية؟",
      answer:
        "لا. العداد أداة تنظيمية لتذكيرك وعدّ مراتك، وليس بديلًا عن قول التلبية نفسها. التلبية عبادة تُقال باللسان.",
    },
    {
      question: "هل يُحفظ العدد؟",
      answer:
        "نعم، يُحفظ في متصفحك فقط باستخدام التخزين المحلي، ولا يُرسل إلى أي خادم. يمكنك إعادة التعيين في أي وقت.",
    },
    {
      question: "هل يعمل بدون إنترنت؟",
      answer:
        "نعم بعد فتح الصفحة، لأن العداد يعمل داخل المتصفح. إذا أغلقت الصفحة، قد تحتاج إلى إعادة فتحها للوصول للعداد.",
    },
    {
      question: "ما الهدف 100؟",
      answer:
        "هو هدف افتراضي للتحفيز فقط، ويمكنك تجاوزه. ليس عددًا مطلوبًا شرعًا، والتلبية تُكرر بحسب حالك وقدرتك.",
    },
  ],
  en: [
    {
      question: "What is the Talbiyah?",
      answer:
        "The Talbiyah is the declaration “Here I am, O Allah, here I am…” It is the slogan of Hajj, recited by the pilgrim in Ihram on the way and continued until the relevant rites begin.",
    },
    {
      question: "Is the counter a substitute for reciting it?",
      answer:
        "No. The counter is an organisational reminder and a way to count, not a substitute for saying the Talbiyah itself. The Talbiyah is an act of worship spoken with the tongue.",
    },
    {
      question: "Is the count saved?",
      answer:
        "Yes, in your browser only using local storage. Nothing is sent to a server, and you can reset it at any time.",
    },
    {
      question: "Does it work offline?",
      answer:
        "Yes, once the page is open, the counter runs in your browser. If you close the page, reopen it to access the counter again.",
    },
    {
      question: "Why is the goal 100?",
      answer:
        "It is only a motivational default and can be exceeded. It is not a required religious number; recite according to your state and ability.",
    },
  ],
};

export default function HajjTalbiyahPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/talbiyah"
    : "https://adwatak.cloud/en/hajj/talbiyah";
  const faqs = ar ? FAQS.ar : FAQS.en;

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "عداد التلبية — تلبية الحج 1448" : "Talbiyah Counter — Hajj 1448",
          description: ar
            ? "عداد تلبية تفاعلي مع نص التلبية وحفظ العدد في المتصفح، للتذكير والتنظيم في الحج."
            : "An interactive Talbiyah counter with the text and browser-saved count, for Hajj reminders and organisation.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "عداد التلبية" : "Talbiyah counter", url: pageUrl },
        ])}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "عداد التلبية" : "Talbiyah counter"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">📿 {ar ? "تذكير وعدّ" : "Reminder and count"}</span>
        <h1>{ar ? "عداد التلبية — لبيك اللهم لبيك" : "Talbiyah counter — Here I am, O Allah"}</h1>
        <p>
          {ar
            ? "نص التلبية وعداد بسيط يساعدك على التذكير والعد. العداد أداة تنظيمية وليس بديلًا عن التلبية نفسها."
            : "The Talbiyah text with a simple counter to help you remember and count. A reminder tool, not a substitute for reciting it."}
        </p>
      </header>

      <TalbiyahCounter lang={lang} />

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "عن التلبية" : "About the Talbiyah"}</h2>
        <p>
          {ar
            ? "التلبية شعار الحج، يقولها الحاج بعد الإحرام في طريقه إلى المشاعر. أكثر منها في الطريق وعند تغير الأحوال، واستحضر معناها: إجابة لله وحده لا شريك له. راجع تفاصيل وقت بدء التلبية وقطعها مع جهة علمية أو منظم الحملة."
            : "The Talbiyah is the slogan of Hajj, recited after entering Ihram on the way to the holy sites. Increase it on the journey and when circumstances change, and reflect on its meaning: answering Allah alone with no partner. Check the details of when it begins and ends with a qualified scholar or your operator."}
        </p>
        <p>
          {ar
            ? "العداد يحفظ رقمك في المتصفح فقط، ويمكنك إعادة تعيينه أو تجاوز الهدف. لا تجعل الانشغال بالعدد يلهيك عن التلبية نفسها."
            : "The counter saves your number in the browser only, and you can reset it or exceed the goal. Do not let counting distract you from the Talbiyah itself."}
        </p>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "كمّل خطتك" : "Continue your plan"}</h2>
            <p>
              {ar
                ? "راجع المناسك، مواقيت الصلاة، وحاسبة التكلفة."
                : "Review the rites, prayer times, and cost calculator."}
            </p>
          </div>
          <div className="hajj-inline-actions">
            <a href={ar ? "/hajj/rituals" : "/en/hajj/rituals"} className="hajj-btn hajj-btn-gold">
              {ar ? "قائمة المناسك" : "Rites checklist"}
            </a>
            <a href={ar ? "/hajj/prayer-times" : "/en/hajj/prayer-times"} className="hajj-btn hajj-btn-outline">
              {ar ? "مواقيت الصلاة" : "Prayer times"}
            </a>
          </div>
        </div>
      </section>

        <HajjDeepContent page="talbiyah" lang={lang} />

      <section className="hajj-section">
        <FAQSection faqs={faqs} lang={lang} />
      </section>

      <div className="hajj-share">
        <ShareButtons lang={lang} />
      </div>
    </div>
  );
}
