"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

interface Result { pixels: number; inches: number; cm: number; mm: number; points: number; picas: number; }

function convertPixel(px: number, dpi: number): Result {
  return { pixels: px, inches: px / dpi, cm: (px / dpi) * 2.54, mm: (px / dpi) * 25.4, points: px * 72 / dpi, picas: px * 6 / dpi };
}

const seoContent = [
  "محول البكسل يتيح لك التحويل الفوري من البكسل إلى سنتيمتر، بوصة، ميليمتر، نقاط، وبيكاس بأي دقة DPI. أداة أساسية لمصممي الويب والجرافيك والطباعة.",
  "أدخل قيمة البكسل، وحدد الـ DPI — الافتراضي 72 للشاشات و300 للطباعة — واحصل على الأبعاد الفعلية بجميع الوحدات الرئيسية في آن واحد.",
  "فهم تحويل البكسل إلى وحدات فيزيائية ضروري لتصميم الويب المتجاوب، تحجيم الصور، تخطيط المستندات، والتأكد من ظهور رسوماتك بشكل صحيح عبر الشاشات والوسائط المطبوعة.",
  "DPI (نقطة لكل بوصة) يحدد عدد البكسل في البوصة الواحدة. عند 300 DPI، صورة 900 بكسل تطبع بحجم 3 بوصات. عند 72 DPI، نفس الصورة تظهر بحجم 12.5 بوصة على الشاشة.",
  "استخدم محول البكسل المجاني لنماذج التصميم، تخطيطات الطباعة، تحجيم الأيقونات، استعلامات CSS، أو أي مشروع يحتاج تحويلات دقيقة من البكسل إلى القياسات الفيزيائية.",
];

const faqs = [
  { question: "ما هو DPI ولماذا يهم؟", answer: "DPI (نقطة لكل بوصة) يحدد كثافة البكسل. DPI أعلى = طباعة أوضح. الشاشات تستخدم 72 DPI، الطباعة تستخدم 300 DPI. تغيير DPI يغير الحجم الفيزيائي دون تغيير عدد البكسل." },
  { question: "كيف أحول البكسل إلى سنتيمتر؟", answer: "اقسم البكسل على DPI لتحصل على البوصات، ثم اضرب في 2.54. مثال: 900 ÷ 300 × 2.54 = 7.62 سم. محولنا يفعل ذلك فورياً لأي DPI." },
  { question: "ما هو DPI القياسي لتصميم الويب؟", answer: "72 DPI هو المعيار التقليدي للشاشات. لكن الشاشات الحديثة عالية الدقة (Retina) تستخدم 144-300 DPI. استخدم محولنا لترى كيف يتغير تصميمك عبر إعدادات DPI مختلفة." },
  { question: "هل يمكن تحويل البكسل للطباعة؟", answer: "نعم! الطباعة تستخدم عادة 300 DPI. أدخل أبعاد البكسل واضبط DPI على 300 لترى حجم الطباعة الدقيق بالبوصة أو السنتيمتر. مثالي للبروشورات والنشرات والملصقات." },
  { question: "ما الفرق بين PPI و DPI؟", answer: "PPI (بكسل لكل بوصة) للشاشات، DPI (نقطة لكل بوصة) للطباعة. غالباً ما يستخدمان بالتبادل. محولنا يعمل مع كليهما." },
];

export default function Client() {
  const [pixels, setPixels] = useState<string>("100");
  const [dpi, setDpi] = useState<string>("72");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleConvert = () => {
    const px = parseFloat(pixels); const d = parseFloat(dpi);
    if (!px || px < 0 || !d || d < 1) return;
    setResults([convertPixel(px, d)]); setShow(true);
  };

  const presets = [[72, "شاشات (72)"], [96, "ويندوز (96)"], [144, "Retina (144)"], [300, "طباعة (300)"], [600, "طباعة عالية (600)"]];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("محول البكسل", "حول البكسل إلى سم، بوصة، مم، نقاط، وبيكاس بأي DPI — أداة مجانية", "https://adwatak.cloud/tools/pixel-converter", "ar", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "الرئيسية", url: "https://adwatak.cloud" }, { name: "محولات", url: "https://adwatak.cloud/tools" }, { name: "محول البكسل", url: "https://adwatak.cloud/tools/pixel-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="ar" category="محولات" categorySlug="tools" toolName="محول البكسل" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🔲 محول البكسل</h1>
        <p className="text-gray-600 mb-6">حول البكسل إلى وحدات فيزيائية — سم، بوصة، مم، نقاط، بيكاس</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">البكسل</label>
            <input type="number" value={pixels} onChange={(e) => setPixels(e.target.value)} min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">DPI</label>
            <input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)} min="1" max="2400" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {presets.map(([val, label]) => (
            <button key={val} onClick={() => { setDpi(String(val)); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${parseFloat(dpi) === val ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{label}</button>
          ))}
        </div>

        <button onClick={handleConvert} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">تحويل</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📏 نتائج التحويل</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {results.map((r, i) => (
                  <tr key={i}>
                    <td className="py-3 px-2" colSpan={2}>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">بكسل</div><div className="text-lg font-bold" dir="ltr">{r.pixels}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">بوصة</div><div className="text-lg font-bold" dir="ltr">{r.inches.toFixed(4)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">سنتيمتر</div><div className="text-lg font-bold" dir="ltr">{r.cm.toFixed(4)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">ميليمتر</div><div className="text-lg font-bold" dir="ltr">{r.mm.toFixed(2)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">نقاط</div><div className="text-lg font-bold" dir="ltr">{r.points.toFixed(2)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">بيكاس</div><div className="text-lg font-bold" dir="ltr">{r.picas.toFixed(4)}</div></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">عند {dpi} DPI: 1 بوصة = {dpi} بكسل</p>
        </div>
      )}

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
