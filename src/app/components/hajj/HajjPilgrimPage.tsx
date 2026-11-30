import HajjPilgrimCard from "./HajjPilgrimCard";
import FAQSection from "../FAQSection";
import HajjDeepContent from "./HajjDeepContent";
import ShareButtons from "../ShareButtons";
import StructuredData, { faqSchema, breadcrumbSchema } from "../StructuredData";
import type { HajjLang } from "@/app/lib/hajj";

const FAQS = {
  ar: [
    {
      question: "هل بيانات البطاقة تُرسل إلى الموقع؟",
      answer:
        "لا. كل البيانات تُحفظ في متصفحك فقط باستخدام التخزين المحلي، ولا تُرسل إلى أي خادم. عند الطباعة، تخرج البطاقة من جهازك مباشرة.",
    },
    {
      question: "ماذا أكتب في البطاقة؟",
      answer:
        "الاسم، اسم الحملة أو رقم المجموعة، هاتفك، هاتف طوارئ أو مرافق، فندق مكة ورقم الغرفة، مخيم منى ورقم الخيمة، وأي ملاحظات طبية أو حساسية مهمة.",
    },
    {
      question: "هل هذه بطاقة رسمية؟",
      answer:
        "لا. هي بطاقة معلومات شخصية للطوارئ والتنظيم، وليست بديلًا عن تصريح الحج أو بطاقة الهوية الرسمية. احمل مستنداتك الرسمية دائمًا.",
    },
    {
      question: "هل يمكن طباعتها؟",
      answer:
        "نعم، اضغط زر الطباعة وستظهر البطاقة وحدها تقريبًا. يمكنك طبع نسختين: واحدة في المحفظة وأخرى في الحقيبة.",
    },
    {
      question: "هل تصلح لمجموعة؟",
      answer:
        "يمكنك إدخال بيانات كل حاج على حدة وطباعة بطاقة لكل شخص. لا تشارك البطاقة علنًا أو تضعها في مكان مكشوف حفاظًا على الخصوصية.",
    },
  ],
  en: [
    {
      question: "Is the card data sent to the website?",
      answer:
        "No. All data is saved in your browser only using local storage and is not sent to any server. Printing happens directly from your device.",
    },
    {
      question: "What should I put on the card?",
      answer:
        "Your name, group or operator, your phone, an emergency or companion phone, Makkah hotel and room number, Mina camp and tent number, and any important medical notes or allergies.",
    },
    {
      question: "Is this an official card?",
      answer:
        "No. It is a personal information card for emergencies and organisation, not a substitute for the Hajj permit or official ID. Always carry your official documents.",
    },
    {
      question: "Can I print it?",
      answer:
        "Yes, use the print button and the card will print mostly on its own. Print two copies: one for your wallet and one for your bag.",
    },
    {
      question: "Can I use it for a group?",
      answer:
        "You can enter each pilgrim's details separately and print one card per person. Do not share the card publicly or leave it in an exposed place to protect privacy.",
    },
  ],
};

export default function HajjPilgrimPage({ lang = "ar" }: { lang?: HajjLang }) {
  const ar = lang === "ar";
  const pageUrl = ar
    ? "https://adwatak.cloud/hajj/pilgrim-card"
    : "https://adwatak.cloud/en/hajj/pilgrim-card";
  const faqs = ar ? FAQS.ar : FAQS.en;

  return (
    <div className="hajj-page">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: ar ? "بطاقة معلومات الحاج للطباعة" : "Printable Pilgrim Information Card",
          description: ar
            ? "بطاقة معلومات الحاج للطباعة: الاسم والمجموعة والفندق ومخيم منى وهاتف الطوارئ، تُحفظ في المتصفح فقط."
            : "A printable pilgrim information card with name, group, hotel, Mina camp, and emergency phone, saved in the browser only.",
          inLanguage: lang,
          isPartOf: { "@type": "WebSite", name: "أدواتك — Adwatak", url: "https://adwatak.cloud/" },
        }}
      />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: ar ? "الرئيسية" : "Home", url: ar ? "https://adwatak.cloud/" : "https://adwatak.cloud/en" },
          { name: ar ? "موسم الحج 1448" : "Hajj 2027", url: ar ? "https://adwatak.cloud/hajj" : "https://adwatak.cloud/en/hajj" },
          { name: ar ? "بطاقة الحاج" : "Pilgrim card", url: pageUrl },
        ])}
      />

      <nav className="hajj-crumb" aria-label="Breadcrumb">
        <a href={ar ? "/" : "/en"}>{ar ? "الرئيسية" : "Home"}</a>
        <span aria-hidden="true">›</span>
        <a href={ar ? "/hajj" : "/en/hajj"}>{ar ? "موسم الحج 1448" : "Hajj 2027"}</a>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{ar ? "بطاقة الحاج" : "Pilgrim card"}</span>
      </nav>

      <header className="hajj-page-head">
        <span className="hajj-eyebrow">🪪 {ar ? "للطوارئ والتنظيم" : "For emergencies and organisation"}</span>
        <h1>{ar ? "بطاقة معلومات الحاج للطباعة" : "Printable pilgrim information card"}</h1>
        <p>
          {ar
            ? "املأ بياناتك واطبع بطاقة صغيرة تحمل اسمك ومجموعتك وفندقك ومخيمك وهاتف الطوارئ. البيانات تبقى في متصفحك فقط."
            : "Fill in your details and print a small card with your name, group, hotel, camp, and emergency phone. Data stays in your browser only."}
        </p>
      </header>

      <HajjPilgrimCard lang={lang} />

      <section className="hajj-section hajj-prose">
        <h2>{ar ? "لماذا بطاقة ورقية؟" : "Why a paper card?"}</h2>
        <p>
          {ar
            ? "قد ينفد شحن الهاتف أو تفقد الشبكة في الزحام. بطاقة ورقية صغيرة في المحفظة تعطي من يساعدك معلومات سريعة: اسمك، مجموعتك، فندقك، وهاتف طوارئ. اكتب عليها فقط ما تحتاجه للطوارئ، ولا تضع رقم جواز السفر أو بيانات بنكية."
            : "Your phone battery may die or the network may be congested. A small paper card in your wallet gives helpers quick information: your name, group, hotel, and an emergency phone. Include only what is needed in an emergency; do not put your passport number or bank details."}
        </p>
        <p>
          {ar
            ? "اطبع نسختين: واحدة في المحفظة وأخرى في الحقيبة. راجع البيانات قبل السفر وحدّثها إذا تغير الفندق أو المخيم. هذه البطاقة ليست بديلًا عن تصريح الحج أو الهوية الرسمية."
            : "Print two copies: one for your wallet and one for your bag. Review the details before travelling and update them if your hotel or camp changes. This card is not a substitute for your Hajj permit or official ID."}
        </p>
      </section>

      <section className="hajj-section">
        <div className="hajj-inline-cta">
          <div>
            <h2>{ar ? "جهّز باقي أدوات الحاج" : "Prepare the rest of your pilgrim tools"}</h2>
            <p>
              {ar
                ? "قائمة التجهيزات، المناسك، ومواقيت الصلاة في المشاعر."
                : "Packing list, rites checklist, and prayer times in the holy sites."}
            </p>
          </div>
          <div className="hajj-inline-actions">
            <a href={ar ? "/hajj/packing-list" : "/en/hajj/packing-list"} className="hajj-btn hajj-btn-gold">
              {ar ? "قائمة التجهيزات" : "Packing list"}
            </a>
            <a href={ar ? "/hajj/rituals" : "/en/hajj/rituals"} className="hajj-btn hajj-btn-outline">
              {ar ? "المناسك" : "Rites"}
            </a>
          </div>
        </div>
      </section>

        <HajjDeepContent page="pilgrim-card" lang={lang} />

      <section className="hajj-section">
        <FAQSection faqs={faqs} lang={lang} />
      </section>

      <div className="hajj-share">
        <ShareButtons lang={lang} />
      </div>
    </div>
  );
}
