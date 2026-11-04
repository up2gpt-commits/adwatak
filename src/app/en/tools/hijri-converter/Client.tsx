"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema ,howToSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

const faqs = [
  { question: "What is Hijri calendar?", answer: "Islamic lunar calendar used by Muslims worldwide for religious events. Started in 622 CE (Hijra of Prophet Muhammad from Mecca to Medina). 12 lunar months = 354–355 days. Shorter than Gregorian year by ~11 days." },
  { question: "How to convert between Hijri and Gregorian?", answer: "Approximate Hijri year = (Gregorian year − 622) ÷ 0.970229. This gives the year only; the month and day require a calendar converter. Our converter works in both directions — Gregorian to Hijri and Hijri to Gregorian — using a simplified Umm al-Qura-based calculation; official dates may differ by a day." },
  { question: "What are the Hijri months?", answer: "Muharram, Safar, Rabi' al-Awwal, Rabi' al-Thani, Jumada al-Awwal, Jumada al-Akhirah, Rajab, Sha'ban, Ramadan, Shawwal, Dhu al-Qi'dah, and Dhu al-Hijjah." },
  { question: "Why is Hijri year shorter than Gregorian?", answer: "Lunar year: 354 days (12 × 29.5 moon cycles). Solar year: 365 days (one Earth orbit). The 11-day difference means Hijri dates shift ~11 days earlier each Gregorian year. Ramadan moves through all seasons every 33 years." },
  { question: "What year is it in Hijri?", answer: "The Hijri year is not a fixed offset from the Gregorian year because the lunar year is about 11 days shorter. The approximate conversion is H = (G − 622) ÷ 0.970229, but the exact year depends on the date. Enter the date in the converter to get the current Hijri year." },
  { question: "What is Umm al-Qura calendar?", answer: "Official Hijri calendar used by Saudi Arabia. Uses calculated lunar months (not actual moon sighting) for administrative purposes. It is the reference for Saudi civil dates. Our converter uses a simplified Umm al-Qura-based calculation; official dates may differ by a day." },
  { question: "Moon sighting vs calculated calendar?", answer: "Moon sighting starts the month when the crescent is sighted; calculated calendars use astronomical prediction. Saudi Arabia uses Umm al-Qura for civil dates but relies on moon sighting for Ramadan and Eid. Different countries may start a month a day or two apart because sighting conditions and official criteria differ." },
  { question: "What is the significance of each month?", answer: "Muharram: Islamic New Year, Ashura (10th). Safar: historically considered unlucky (superstition only). Rabi' al-Awwal: Prophet Muhammad's birth (Mawlid). Ramadan: fasting month, Quran revelation. Shawwal: Eid al-Fitr. Dhu al-Hijjah: Hajj pilgrimage, Eid al-Adha." },
  { question: "Does Saudi Arabia use the Hijri calendar officially?", answer: "Yes, in government transactions (salaries, government contracts, visas) the Hijri calendar is used. The private sector often uses Gregorian. Umm al-Qura is the official reference in Saudi Arabia." },
  { question: "How do I calculate my age in Hijri?", answer: "Subtract your Hijri birth year from the current Hijri year. For a precise result, convert your birth date and today's date to Hijri with this converter, then compare the dates. The year difference gives your Hijri age." },
  { question: "Are all Hijri months 29 or 30 days?", answer: "Yes, the lunar month is either 29 or 30 days depending on sighting of the crescent. There is no 28- or 31-day month in the Hijri calendar. This differs from the Gregorian calendar, which has 28, 30, and 31-day months." },
  { question: "How is the start of Ramadan determined?", answer: "It depends on sighting the crescent after sunset on the 29th of Sha'ban. If the crescent is seen, the next day is the first of Ramadan. If not, Sha'ban is completed to 30 days. In Saudi Arabia, the Supreme Court is responsible for announcing the confirmed sighting." },
  { question: "Is date conversion important in official transactions?", answer: "Yes. In Saudi Arabia, government contracts, lease contracts, visas, birth and death certificates, and divorce deeds use the Hijri calendar. Residency permits and form renewals also rely on the Hijri date. The private sector often uses Gregorian alongside it." },
  { question: "What is the difference between the Hijri and Islamic calendar?", answer: "The Hijri calendar is the same as the Islamic calendar — both are based on the Prophet's migration. It is called Hijri in reference to the migration, and Islamic because it is the calendar of Muslims. In Iran and Afghanistan, a slightly different solar Hijri calendar is used." },
  { question: "Can I convert more than one date?", answer: "Yes. You can convert in both directions and repeat the process as often as you need. The tool converts one date per calculation, without registration." },
  { question: "Why is there sometimes a one-day difference between Umm al-Qura and other calendars in some months?", answer: "Because some months rely on actual sighting and others on astronomical calculation, and the month start may conflict; the month may be 29 days in one calendar and 30 in another. This happens in absolute terms about once or twice a year, and no calendar can correct it because it is a difference in criterion, not calculation." },
  { question: "Can Hijri-to-Gregorian conversion with the zodiac be absolutely accurate?", answer: "The Hijri calendar cannot be converted to a zodiac sign with definitive accuracy without first specifying the calendar used, and the zodiac itself has two definitions (common and astronomical) that differ at the boundaries. A calendar conversion determines the Gregorian date; interpreting the zodiac remains an interpretive calculation, not an official document." },
  { question: "How do I convert an old Hijri date when I don't know which calendar it was written in?", answer: "Use the nearest months and check the day and the occasion surrounding the date, such as a Friday or a known season. Converting an old Hijri date to Gregorian for a distant year remains approximate within one to two days, and official dates should not be built on it." },
];

const relatedTools = [

  { title: "Age Calculator", icon: "🎂", href: "/en/tools/age-calculator" },
  { title: "Zakat Calculator", icon: "☪️", href: "/en/tools/zakat-calculator" },
  { title: "Inheritance Calculator", icon: "📜", href: "/en/tools/inheritance-calculator" },
  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
  { title: "Calorie Calculator", icon: "🔥", href: "/en/tools/calorie-calculator" },
  { title: "Unit Converter", icon: "📏", href: "/en/tools/unit-converter" },
  { title: "Qibla Camera (AR)", icon: "📸", href: "/en/tools/qibla-camera" },
    { title: "Prayer Times", icon: "🕌", href: "/en/tools/prayer-times" },
    { title: "Qibla Direction", icon: "🧭", href: "/en/tools/qibla-direction" },
    { title: "Umrah Calculator", icon: "🕋", href: "/en/tools/umrah-calculator" },
    { title: "Tasbeeh Counter", icon: "📿", href: "/en/tools/tasbeeh-counter" },
    { title: "Fidyah & Kaffarah", icon: "🌲", href: "/en/tools/fidyah-kaffarah" },
];

const seoContent = [
  "Our free Hijri Converter converts between Islamic (Hijri) and Gregorian (Western) calendar dates instantly. Enter either date to see its equivalent. Perfect for tracking Ramadan dates, Islamic holidays, planning Hajj, and converting birth dates for official documents.",
  "The Islamic calendar has 12 lunar months totaling 354–355 days. This means Hijri dates shift about 11 days earlier each Gregorian year, so Ramadan moves gradually through the seasons. Our converter handles the conversion for any date.",
  "Calendar methods: Our converter uses a simplified Umm al-Qura-based calculation. Official Umm al-Qura dates and actual moon sighting may differ by a day depending on location and visibility conditions. Check local moon sighting announcements for Ramadan and Eid dates.",
  "Common uses: (1) Find your Hijri birth date. (2) Check Ramadan start/end dates for any year. (3) Convert contract dates for Saudi business. (4) Plan Eid al-Adha and Hajj dates. (5) Track Islamic anniversary dates (marriage, conversion).",
  "Related: Use our Zakat Calculator with your Hijri date for annual Zakat calculation. The Inheritance Calculator works with Hijri dates. The Age Calculator can use your Hijri birth date. The Gold Calculator helps with Zakat on gold.",
  "The Hijri calendar is central to Muslim life. Use our converter to plan religious events, understand Islamic dates, and connect the two calendar systems. Free and available in your browser."
];

const monthNames = ["Muharram","Safar","Rabi' al-Awwal","Rabi' al-Thani","Jumada al-Awwal","Jumada al-Akhirah","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qi'dah","Dhu al-Hijjah"];

export default function Client() {
  const [mode, setMode] = useState<"h2g" | "g2h">("h2g");
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("1");
  const [day, setDay] = useState("");
  const [result, setResult] = useState<any>(null);

  const toGregorian = (y: number, m: number, d: number) => {
    const jd = Math.floor((11 * y + 3) / 30) + Math.floor((m - 1) * 29.5) + d + 1948440 - 385;
    const l = jd + 68569; const n = Math.floor(4 * l / 146097);
    const l2 = l - Math.floor((146097 * n + 3) / 4);
    const i = Math.floor(4000 * (l2 + 1) / 1461001);
    const l3 = l2 - Math.floor(1461 * i / 4) + 31;
    const j = Math.floor(80 * l3 / 2447);
    const dd = l3 - Math.floor(2447 * j / 80);
    const mm = Math.floor(j / 11);
    return { y: 100 * (n - 49) + i + mm, m: mm + 2 - 12 * mm, d: dd };
  };

  const toHijri = (y: number, m: number, d: number) => {
    const a1 = Math.floor((m - 14) / 12);
    const jd1 = (1461 * (y + 4800 + a1)) / 4;
    const jd2 = (367 * (m - 2 - 12 * a1)) / 12;
    const jd3 = (3 * Math.floor((y + 4900 + a1) / 100)) / 4;
    const jd = Math.floor(jd1) + Math.floor(jd2) - Math.floor(jd3) + d - 32075;
    const l = jd - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    const l2 = l - 10631 * n + 354;
    const j1 = Math.floor((10985 - l2) / 5316);
    const j2 = Math.floor((50 * l2) / 17719);
    const j3 = Math.floor(l2 / 5670);
    const j4 = Math.floor((43 * l2) / 15238);
    const j = j1 * j2 + j3 * j4;
    const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const mh = Math.floor((24 * l3) / 709);
    const dd = l3 - Math.floor((709 * mh) / 24);
    return { y: 30 * n + j - 30, m: mh, d: dd };
  };

  const convert = () => {
    const y = parseFloat(year), m = parseFloat(month), d = parseFloat(day);
    if (y <= 0 || m <= 0 || d <= 0) return;
    if (mode === "h2g") {
      const r = toGregorian(y, m, d);
      setResult({ from: `${d} ${monthNames[m-1] || ''} ${y} AH`, to: `${r.d}/${r.m}/${r.y} CE`, input: "Hijri", output: "Gregorian" });
    } else {
      const r = toHijri(y, m, d);
      setResult({ from: `${d}/${m}/${y} CE`, to: `${r.d} ${monthNames[r.m-1] || ''} ${r.y} AH`, input: "Gregorian", output: "Hijri" });
    }
  };

  const schemaName = "Hijri ↔ Gregorian Converter";
  const schemaDesc = `Online Hijri ↔ Gregorian Converter - free tool`;
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/en/tools/hijri-converter";
  const breadcrumbItems = [
    { name: "Home", url: "https://adwatak.cloud/en" },
    { name: "Converters", url: "https://adwatak.cloud/en/category/calculators" },
    { name: "Hijri ↔ Gregorian Converter", url: "https://adwatak.cloud/en/tools/hijri-converter" },
  ];
  return (
    <div className="max-w-[760px] mx-auto">
        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'en', schemaCategory)} />
        <StructuredData data={faqSchema(faqs, faqs.length)} />
        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      {/* GEO: Speakable — marks key content for AI/voice engines (ChatGPT, Perplexity, Google Assistant) */}
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      {/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("How to use this tool", "Free online tool. Works directly in your browser. No registration required.", [{name:"Open the tool",text:"Navigate to this tool page on Adwatak"},{name:"Enter your data",text:"Fill in the required fields"},{name:"Get results",text:"Click the calculate or generate button"},{name:"Use or share",text:"Copy, download, or share the results"}],"less than a minute","en")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />

      <Breadcrumb category="Islamic Tools" categorySlug="calculators" toolName="Hijri ↔ Gregorian Converter" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🌙 Hijri ↔ Gregorian Converter</h1>
        <p className="text-sm text-gray-500 mb-6">Convert dates between the Hijri and Gregorian calendars</p>
        <div className="flex gap-2 mb-4">
          <button onClick={() => setMode("h2g")}
            className={`flex-1 p-3 rounded-xl border-2 font-semibold cursor-pointer font-inherit ${mode === "h2g" ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 text-gray-700"}`}>
            Hijri → Gregorian
          </button>
          <button onClick={() => setMode("g2h")}
            className={`flex-1 p-3 rounded-xl border-2 font-semibold cursor-pointer font-inherit ${mode === "g2h" ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 text-gray-700"}`}>
            Gregorian → Hijri
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Day</label><input type="number" value={day} onChange={(e) => setDay(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Month</label><input type="number" value={month} onChange={(e) => setMonth(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Year</label><input type="number" value={year} onChange={(e) => setYear(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1445" /></div>
        </div>
        <button onClick={convert}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">
          Convert
        </button>
      </div>
      {result && (
        <div className="bg-green-50 rounded-xl p-6 text-center border border-green-200 mb-6">
          <p className="text-xs text-green-600">{result.from}</p>
          <p className="text-xs text-gray-400 my-1">↓ Convert ↓</p>
          <p className="text-xl font-extrabold text-green-900">{result.to}</p>
        </div>
      )}
      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
    <ShareButtons lang="en" />
    </div>
  );
}
