"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

type Gender = "male" | "female";
type Frame = "small" | "medium" | "large";

interface Result {
  formula: string;
  weight: number;
  range: string;
}

function calculateIdealWeight(height: number, gender: Gender, frame: Frame, age: number): Result[] {
  const h = height; // cm
  const base = h - 152.4; // height above 5ft (152.4cm)

  // Devine (1974)
  let devine: number;
  if (gender === "male") devine = 50 + 2.3 * base / 2.54;
  else devine = 45.5 + 2.3 * base / 2.54;

  // Robinson (1983)
  let robinson: number;
  if (gender === "male") robinson = 52 + 1.9 * base / 2.54;
  else robinson = 49 + 1.7 * base / 2.54;

  // Miller (1983)
  let miller: number;
  if (gender === "male") miller = 56.2 + 1.41 * base / 2.54;
  else miller = 53.1 + 1.36 * base / 2.54;

  // Hamwi (1964)
  let hamwi: number;
  if (gender === "male") hamwi = 48 + 2.7 * base / 2.54;
  else hamwi = 45.5 + 2.2 * base / 2.54;

  // Frame size adjustment (Hamwi specific)
  const frameAdjust: Record<Frame, number> = { small: 0.9, medium: 1.0, large: 1.1 };
  hamwi *= frameAdjust[frame];

  // Age adjustment: slight increase for older adults
  const ageAdjust = age > 50 ? 1.02 : age > 30 ? 1.0 : 0.98;
  devine *= ageAdjust;
  robinson *= ageAdjust;
  miller *= ageAdjust;
  hamwi *= ageAdjust;

  return [
    { formula: "Devine (1974)", weight: Math.round(devine * 10) / 10, range: `${Math.round(devine * 0.9 * 10) / 10} - ${Math.round(devine * 1.1 * 10) / 10}` },
    { formula: "Robinson (1983)", weight: Math.round(robinson * 10) / 10, range: `${Math.round(robinson * 0.9 * 10) / 10} - ${Math.round(robinson * 1.1 * 10) / 10}` },
    { formula: "Miller (1983)", weight: Math.round(miller * 10) / 10, range: `${Math.round(miller * 0.9 * 10) / 10} - ${Math.round(miller * 1.1 * 10) / 10}` },
    { formula: "Hamwi (1964)", weight: Math.round(hamwi * 10) / 10, range: `${Math.round(hamwi * 0.9 * 10) / 10} - ${Math.round(hamwi * 1.1 * 10) / 10}` },
  ];
}

const seoContent = [
  "Our Ideal Weight Calculator uses four medically recognized formulas — Devine, Robinson, Miller, and Hamwi — to estimate your healthy weight range based on gender, height, age, and body frame size.",
  "Simply enter your details: select male or female, input height in centimeters, provide your age, and choose small, medium, or large body frame. Get instant results calculated using all four methods side by side.",
  "The Devine formula (1974) is widely used in clinical settings for medication dosing. Robinson (1983) and Miller (1983) offer refined adjustments, while Hamwi (1964) uniquely considers body frame size for personalized estimation.",
  "Knowing your ideal weight helps set realistic fitness goals, monitor health risks, and maintain a balanced lifestyle. It serves as a guide — not an absolute target — for better well-being.",
  "This free online calculator lets you compare results across established formulas. Ideal weight varies by individual; consult a healthcare professional for a comprehensive health assessment.",
];

const faqs = [
  { question: "What is ideal body weight?", answer: "Ideal body weight is an estimated weight range considered optimal for health based on height, gender, and body frame. It serves as a general guideline, not an exact target, and helps assess healthy weight ranges." },
  { question: "Which formula is most accurate?", answer: "No single formula is universally most accurate. Devine is common in clinical settings. Hamwi adjusts for frame size. Our calculator shows all four so you can see the range and understand your healthy weight zone." },
  { question: "How does body frame size affect ideal weight?", answer: "Frame size reflects bone structure — small frames typically weigh less, large frames more. The Hamwi formula adjusts ideal weight by ±10% based on your frame selection for a more personalized result." },
  { question: "Can I use this for children or athletes?", answer: "This tool is designed for adults aged 18+. Athletes with high muscle mass may get results that appear overweight, as these formulas don't account for lean muscle. Children should use growth percentile charts instead." },
  { question: "Why do results differ between formulas?", answer: "Each formula was derived from different population studies at different times. Variations are normal — the range across all four formulas gives a broader perspective on what's considered a healthy weight for you." },
];

const relatedTools = [
  { name: "BMI Calculator", slug: "bmi-calculator" },
  { name: "Calorie Calculator", slug: "calorie-calculator" },
  { name: "Pregnancy Calculator", slug: "pregnancy-calculator" },
];

export default function Client() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState<string>("175");
  const [age, setAge] = useState<string>("30");
  const [frame, setFrame] = useState<Frame>("medium");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleCalc = () => {
    const h = parseFloat(height);
    const a = parseInt(age) || 30;
    if (!h || h < 100 || h > 250) return;
    setResults(calculateIdealWeight(h, gender, frame, a));
    setShow(true);
  };

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Ideal Weight Calculator", "Calculate your ideal body weight using Devine, Robinson, Miller, and Hamwi formulas — free online tool", "https://adwatak.cloud/en/tools/ideal-weight", "en", "Health")} />
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Health Tools", url: "https://adwatak.cloud/en/tools" }, { name: "Ideal Weight Calculator", url: "https://adwatak.cloud/en/tools/ideal-weight" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="en" category="Health Tools" categorySlug="tools" toolName="Ideal Weight Calculator" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">⚖️ Ideal Weight Calculator</h1>
        <p className="text-gray-600 mb-6">Calculate your ideal body weight using 4 trusted formulas</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <div className="flex gap-2">
              <button onClick={() => setGender("male")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "male" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👨 Male</button>
              <button onClick={() => setGender("female")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "female" ? "bg-pink-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👩 Female</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Body Frame</label>
            <div className="flex gap-2">
              {(["small", "medium", "large"] as Frame[]).map((f) => (
                <button key={f} onClick={() => setFrame(f)} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium capitalize transition-colors ${frame === f ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{f}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} min="100" max="250" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age (years)</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="18" max="120" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <button onClick={handleCalc} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Calculate Ideal Weight</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📊 Results</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-600">Formula</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Ideal Weight (kg)</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Healthy Range (kg)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">{r.formula}</td>
                    <td className="py-3 px-2 text-right font-bold text-blue-600">{r.weight}</td>
                    <td className="py-3 px-2 text-right text-gray-600">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">* Results are estimates. Consult a healthcare professional for medical advice.</p>
        </div>
      )}

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
