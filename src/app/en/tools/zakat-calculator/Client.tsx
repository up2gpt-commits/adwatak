"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema ,howToSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }

const faqs = [
  { question: "What is Zakat?", answer: "Zakat is the third pillar of Islam — an obligatory charity of 2.5% of wealth held for one lunar year. It applies to cash, gold, silver, investments, business inventory, and rental income above the Nisab threshold." },
  { question: "What is Nisab?", answer: "The minimum wealth threshold before Zakat is due. Nisab = the value of 85g of gold or 595g of silver at today's price. Multiply 85 by the current gold gram price, or 595 by the current silver gram price. Using the silver Nisab includes more people, and many scholars recommend it." },
  { question: "What wealth is Zakat-eligible?", answer: "Cash (bank accounts, savings), gold and silver (including jewelry by most scholars), stocks and investments, business inventory (not fixed assets), rental income, cryptocurrency (growing consensus), loans you expect to be repaid." },
  { question: "What wealth is exempt from Zakat?", answer: "Primary residence, personal car, business equipment, household furniture, debts owed to others, salary before you receive it, retirement accounts (401k/IRA — unvested or inaccessible portions). Contested by some scholars." },
  { question: "When is Zakat due?", answer: "After one lunar year (355 days) of holding wealth above Nisab. Choose a fixed date (e.g., Ramadan 1st) to simplify calculation. Pay at any time during the year. Many pay in Ramadan for multiplied rewards." },
  { question: "Who receives Zakat?", answer: "Eight categories from Quran 9:60: the poor, the needy, Zakat administrators, those whose hearts are to be reconciled, slaves/captives, those in debt, for Allah's cause (fi sabilillah), and the stranded traveler." },
  { question: "Can Zakat be paid in advance?", answer: "Yes, you can pay Zakat before the year ends if you're sure wealth will stay above Nisab. Some scholars allow paying months in advance. Calculate at year-end and pay immediately — don't delay." },
  { question: "Zakat on gold jewelry?", answer: "Most scholars: gold jewelry is Zakat-eligible at 2.5%. Some (Hanafi): jewelry for permissible use is exempt. To be safe, calculate Zakat on jewelry value. Check with your scholar for their ruling." },
  { question: "Zakat on stocks?", answer: "Two methods: (1) 2.5% of total stock value (easier, conservative). (2) Zakat only on the portion representing company assets (cash + inventory + receivables). For index funds: method 1 is simpler. For individual stocks: method 2 is more accurate." },
  { question: "Zakat on rental income?", answer: "Zakat is 2.5% of the net rental income received during the year (after expenses, mortgage payments). Not the property value itself. If rent = $24,000/year, expenses = $8,000, net = $16,000, Zakat = $400." },
  { question: "Can Zakat be given to family?", answer: "Yes, to eligible relatives whom you're not financially obligated to support: siblings, cousins, aunts, uncles, in-laws. Not to parents, children, or spouse (you must support them anyway). Intention matters — give as Zakat, not a gift." },
  { question: "Can Zakat be given to non-Muslims?", answer: "According to Abu Hanifa and many contemporary scholars: Zakat can be given to poor non-Muslims, especially those in need. This builds community relations. Most scholars agree it can be given to 'those whose hearts are to be reconciled.'" },
  { question: "Is Zakat due on monthly salary?", answer: "Not as soon as you receive it. A salary you spend on living expenses is not zakatable. The part you save joins your savings, and Zakat is due on the total once it reaches Nisab and one lunar year passes. The same rule applies to bonuses and allowances." },
  { question: "How do I calculate Zakat on gold in grams?", answer: "Convert the gold to its 24K equivalent first. If you own 200g of 21K gold, that is 200 × 21 ÷ 24 = 175g of 24K gold. If the result is 85g or more, Zakat is 2.5% of the current value of that pure gold: 175g × today's 24K gram price × 2.5%." },
  { question: "Does Zakat decrease wealth?", answer: "No. The Prophet (peace be upon him) said that charity does not decrease wealth. Zakat purifies the wealth and is believed to increase barakah. Economically, it moves money to those in need and supports circulation rather than hoarding." },
  { question: "What is the difference between Zakat on wealth and Zakat al-Fitr?", answer: "Zakat on wealth is an obligatory 2.5% on savings and assets that reach Nisab and complete a lunar year. Zakat al-Fitr is a fixed amount of food — about 2.5 kg of the local staple — due from every Muslim before the Eid al-Fitr prayer. They have separate rules; this calculator only computes Zakat on wealth." },
  { question: "Is Zakat due on investment funds?", answer: "Yes. Investment funds are zakatable. If the fund is managed by a Sharia-compliant body, it may pay Zakat on your behalf; check its annual report. If it does not, calculate 2.5% of your investment value on your Zakat date." },
  { question: "What about Zakat on debts owed to me?", answer: "If the debt is owed by someone who can pay, include it with your wealth and pay Zakat on it each year. If the debtor is insolvent and you cannot collect easily, no Zakat is due until you receive it — then pay Zakat for one year only." },
  { question: "How do I calculate Zakat at 2.5%?", answer: "Add your zakatable assets: cash, bank balances, gold, silver, stocks held for trading, and business inventory. Subtract immediate debts. If the result reaches the Nisab — about 595g of silver or 85g of gold at today's price — and a lunar year has passed, pay 2.5%. Example: $80,000 in savings × 2.5% = $2,000." },
  { question: "What are the Nisab amounts for gold and silver in numbers?", answer: "The gold Nisab is about 85g of 24K gold (20 mithqal). The silver Nisab is about 595g of silver. For 21K gold, convert grams × 21 ÷ 24; for 18K, grams × 18 ÷ 24. Then compare the result with 85g or multiply the pure grams by the current 24K gram price." },
  { question: "What is the difference between Zakat, Sadaqah, and Fidyah?", answer: "Zakat is an obligation with a fixed rate, Nisab, and lunar year. Sadaqah is voluntary charity with no minimum or maximum. Fidyah is compensation for someone who cannot fast — due to chronic illness or old age — and is one meal for a poor person per missed day; its value varies by country. Our Fidyah & Kaffarah calculator estimates the food value by number of days." },
  { question: "Is the calculator free and usable without registration?", answer: "Yes. All calculations run in your browser. We do not ask for your name or email, and the amounts you enter are not stored. You can use it as often as you need and compare results after changing the gold or silver price." },
  { question: "Does registering Zakat on a Saudi platform count as paying it?", answer: "Calculating or registering is not the same as delivering the payment. If you calculate your Zakat, then donate through a Saudi national platform and the funds reach eligible recipients, that is a valid payment, God willing. Make sure the money is spent on the eight Zakat categories, not on general charity." },
  { question: "Does the gold Zakat calculator count used jewelry?", answer: "The calculator counts whatever value you enter. If you follow the stricter view that daily-wear jewelry is zakatable once it reaches Nisab, add its current resale value under gold. If you follow the view that it is exempt, leave it out. The calculator does not decide the ruling for you; it applies 2.5% to whatever you include." },
  { question: "What is the Nisab in paper currency today?", answer: "It is the value of 85g of gold or 595g of silver at today's price. Some scholars take the higher of the two as the safer choice for the poor today; others take the lower to include more people. If your total wealth reaches the threshold you follow and one lunar year passes, Zakat is 2.5%." },
];

const relatedTools = [

  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
  { title: "Inheritance Calculator", icon: "📜", href: "/en/tools/inheritance-calculator" },
  { title: "Hijri Converter", icon: "🌙", href: "/en/tools/hijri-converter" },
  { title: "Prayer Times", icon: "🕌", href: "/en/tools/prayer-times" },
  { title: "Compound Interest", icon: "📈", href: "/en/tools/compound-interest" },
  { title: "Profit Margin", icon: "📐", href: "/en/tools/profit-margin" },
  { title: "Qibla Camera (AR)", icon: "📸", href: "/en/tools/qibla-camera" },
    { title: "Qibla Direction", icon: "🧭", href: "/en/tools/qibla-direction" },
    { title: "Umrah Calculator", icon: "🕋", href: "/en/tools/umrah-calculator" },
    { title: "Tasbeeh Counter", icon: "📿", href: "/en/tools/tasbeeh-counter" },
    { title: "Fidyah & Kaffarah", icon: "🌲", href: "/en/tools/fidyah-kaffarah" },
];

const seoContent = [
  "Our Zakat Calculator helps Muslims calculate their annual Zakat obligation accurately. Enter your cash savings, gold/silver value, investments, and business inventory. The calculator automatically checks Nisab threshold and calculates 2.5% of Zakat-eligible wealth.",
  "Example: $15,000 in savings, $5,000 in gold, $10,000 in stocks, $3,000 business inventory. Total Zakatable wealth = $33,000. Above Nisab ($500-6,000 depending on calculation). Zakat = $33,000 × 2.5% = $825. Due annually.",
  "Calculation steps: (1) Determine your Zakat date (same day each lunar year). (2) List all Zakatable assets: cash, gold, silver, stocks, business inventory, rental income, cryptocurrency. (3) Subtract immediate debts and expenses. (4) Check if remaining exceeds Nisab. (5) Pay 2.5%.",
  "Gold Nisab: 85g × current gold price per gram. Silver Nisab: 595g × current silver price. Using silver Nisab ($500-600) includes more wealth and is recommended by many scholars. Check current gold/silver prices in our Gold Calculator.",
  "Related: Use our Gold Calculator to get accurate gold value for Zakat. The Inheritance Calculator helps with Islamic estate planning. The Hijri Converter tracks the lunar year for your Zakat anniversary date.",
  "Tip: Maintain a Zakat spreadsheet throughout the year. Record major changes in wealth quarterly. When Zakat month arrives, calculations take 10 minutes. Donating in Ramadan multiplies rewards. Use our calculator to ensure accuracy — incorrect Zakat is not accepted."
];

export default function Client() {
  const [cash, setCash] = useState("15000");
  const [gold, setGold] = useState("5000");
  const [stocks, setStocks] = useState("10000");
  const [business, setBusiness] = useState("3000");
  const [result, setResult] = useState<{ total: number; nisabCheck: string; zakat: number } | null>(null);

  const calculate = () => {
    const total = [cash, gold, stocks, business].reduce((s, v) => s + (parseFloat(v) || 0), 0);
    const nisab = 500; // using silver nisab
    setResult({ total, nisabCheck: total >= nisab ? "Above Nisab" : "Below Nisab", zakat: total >= nisab ? total * 0.025 : 0 });
  };

  const schemaName = "Zakat Calculator";
const schemaDesc = `Online Zakat Calculator - free tool`;
const schemaCategory = "Utility";
const schemaUrl = "https://adwatak.cloud/en/tools/zakat-calculator";
const breadcrumbItems = [
  { name: "Home", url: "https://adwatak.cloud/en" },
  { name: "Islamic Tools", url: "https://adwatak.cloud/en/category/calculators" },
  { name: "Zakat Calculator", url: "https://adwatak.cloud/en/tools/zakat-calculator" },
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

      <Breadcrumb category="Islamic Tools" categorySlug="calculators" toolName="Zakat Calculator" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">☪️ Zakat Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Calculate your annual Zakat obligation accurately</p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Cash & Savings ($)</label><input type="number" value={cash} onChange={(e) => setCash(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="15000" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Gold & Silver ($)</label><input type="number" value={gold} onChange={(e) => setGold(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="5000" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Stocks & Investments ($)</label><input type="number" value={stocks} onChange={(e) => setStocks(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10000" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Business Inventory ($)</label><input type="number" value={business} onChange={(e) => setBusiness(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="3000" /></div>
        </div>
        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculate Zakat</button>
      </div>
      {result && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200"><p className="text-xs text-blue-600 mb-1">Total Wealth</p><p className="text-xl font-extrabold text-blue-900">${fmt(result.total)}</p></div>
          <div className="bg-yellow-50 rounded-xl p-5 text-center border border-yellow-300"><p className="text-xs text-yellow-700 mb-1">Status</p><p className="text-xl font-extrabold text-yellow-900">{result.nisabCheck}</p></div>
          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200"><p className="text-xs text-green-600 mb-1">Zakat Due (2.5%)</p><p className="text-xl font-extrabold text-green-900">${fmt(result.zakat)}</p></div>
        </div>
      )}
      <SEOContent content={seoContent} />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} />
    <ShareButtons lang="en" />
    </div>
  );
}
