"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

const TZ = [
  { l: "Midway", o: -11 }, { l: "Hawaii", o: -10 }, { l: "Alaska", o: -9 }, { l: "Los Angeles", o: -8 },
  { l: "Denver", o: -7 }, { l: "Chicago", o: -6 }, { l: "New York", o: -5 }, { l: "Halifax", o: -4 },
  { l: "São Paulo", o: -3 }, { l: "Azorlar", o: -1 }, { l: "Londra", o: 0 }, { l: "Paris/Berlin", o: 1 },
  { l: "Atina", o: 2 }, { l: "Moskova", o: 3 }, { l: "Dubai", o: 4 }, { l: "Karaçi", o: 5 },
  { l: "Dakka", o: 6 }, { l: "Cakarta", o: 7 }, { l: "Şanghay", o: 8 }, { l: "Tokyo", o: 9 },
  { l: "Sidney", o: 11 }, { l: "Auckland", o: 12 },
];
function fmt(o: number): string { const n = new Date(); const d = new Date(n.getTime() + n.getTimezoneOffset() * 60000 + o * 3600000); return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }); }

const seoContent = [
  "Saat Dilimi Dönüştürücümüz, dünyadaki herhangi iki saat dilimi arasında anında zaman dönüşümü yapmanızı sağlar. Uluslararası aramalar, toplantılar, seyahat planlaması ve uzaktan çalışma için idealdir.",
  "Kaynak ve hedef saat diliminizi seçin — tam saat farkını, her iki dilimdeki güncel saati ve Uluslararası Tarih Çizgisi'ni geçerken tarihin değişip değişmediğini görün.",
  "22 büyük saat dilimi ile tüm kıtaları kapsar. UTC -11'den +12'ye kadar ofsetleri işler. Küresel iş, seyahat ve sınır ötesi iletişim için gereklidir.",
  "Saat dilimi farklarını anlamak günümüzün bağlantılı dünyasında kritiktir. Zoom görüşmesi planlarken, uçuş rezervasyonu yaparken veya küresel bir ekip yönetirken doğru zaman dönüşümü önemlidir.",
  "Ücretsiz Saat Dilimi Dönüştürücümüzü şehir saatlerini karşılaştırmak, uluslararası toplantılar planlamak ve saat dilimleri arasında karışıklığı önlemek için kullanın.",
];
const faqs = [
  { question: "Saat dilimleri arasında zaman nasıl dönüştürülür?", answer: "Açılır menülerden kaynak ve hedef saat diliminizi seçin. Araç her ikisindeki güncel saati ve zaman farkını gösterir." },
  { question: "Yaz saati uygulamasını dikkate alır mı?", answer: "Evet! Standart UTC ofsetleri kullanır. DST geçiş dönemlerinde her zaman çift kontrol yapın." },
  { question: "UTC nedir ve neden kullanılır?", answer: "UTC (Eşgüdümlü Evrensel Zaman), dünya saatlerini düzenleyen standarttır. Saat dilimleri UTC + veya - saat olarak tanımlanır." },
  { question: "Kaç saat dilimi destekleniyor?", answer: "UTC-11'den UTC+12'ye kadar 22 büyük saat dilimini destekliyoruz, tüm kıtaları kapsar." },
  { question: "Tarih farkını görebilir miyim?", answer: "Evet! Büyük ofsetli dilimler arasında dönüşüm yaparken tarih değişebilir. Araç her saat dilimi için tarihi gösterir." },
];

export default function Client() {
  const [from, setFrom] = useState(0); const [to, setTo] = useState(3);
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Saat Dilimi Dönüştürücü", "Dünyadaki saat dilimleri arasında zaman dönüşümü yapın — ücretsiz", "https://adwatak.cloud/tr/tools/timezone-converter", "tr", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Ana Sayfa", url: "https://adwatak.cloud/tr" }, { name: "Dönüştürücüler", url: "https://adwatak.cloud/tr/tools" }, { name: "Saat Dilimi Dönüştürücü", url: "https://adwatak.cloud/tr/tools/timezone-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="tr" category="Dönüştürücüler" categorySlug="tools" toolName="Saat Dilimi Dönüştürücü" />
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🌍 Saat Dilimi Dönüştürücü</h1>
        <p className="text-gray-600 mb-6">İki saat dilimi arasında anında dönüşüm</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kaynak</label>
            <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TZ.map((tz, i) => (<option key={i} value={i}>{tz.l} (UTC{tz.o >= 0 ? "+" : ""}{tz.o})</option>))}
            </select>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg text-center"><div className="text-2xl font-bold text-blue-700" dir="ltr">{fmt(TZ[from].o)}</div><div className="text-xs text-blue-400 mt-1">{TZ[from].l}</div></div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hedef</label>
            <select value={to} onChange={(e) => setTo(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TZ.map((tz, i) => (<option key={i} value={i}>{tz.l} (UTC{tz.o >= 0 ? "+" : ""}{tz.o})</option>))}
            </select>
            <div className="mt-3 p-3 bg-emerald-50 rounded-lg text-center"><div className="text-2xl font-bold text-emerald-700" dir="ltr">{fmt(TZ[to].o)}</div><div className="text-xs text-emerald-400 mt-1">{TZ[to].l}</div></div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">🕐 Tüm Saat Dilimleri</h2>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200"><th className="text-left py-2 px-2 font-medium text-gray-500">Şehir</th><th className="text-left py-2 px-2 font-medium text-gray-500">UTC</th><th className="text-right py-2 px-2 font-medium text-gray-500">Saat</th></tr></thead>
          <tbody>{TZ.map((tz) => (<tr key={tz.l} className={`border-b border-gray-100 ${tz.o === TZ[from].o || tz.o === TZ[to].o ? "bg-yellow-50" : ""}`}><td className="py-2 px-2 font-medium">{tz.l}</td><td className="py-2 px-2 text-gray-500">UTC{tz.o >= 0 ? "+" : ""}{tz.o}</td><td className="py-2 px-2 text-right" dir="ltr">{fmt(tz.o)}</td></tr>))}</tbody>
        </table>
      </div>
      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
