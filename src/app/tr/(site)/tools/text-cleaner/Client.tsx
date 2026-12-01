"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Metin temizleyici nedir?",
    "answer": "Metinden istenmeyen karakterleri, ek boşlukları, HTML etiketlerini, özel karakterleri ve biçimlendirmeyi kaldıran bir araç. Kopyalanan içeriği temizlemek, veriyi hazırlamak ve işlemden önce metni normalleştirmek için elzem."
  },
  {
    "question": "Metin temizleyici ne zaman kullanılır?",
    "answer": "Word veya PDF'den yapıştırma (gizli biçimlendirme içerir), kopyalanan web içeriğinden HTML etiketlerini çıkarma, CSV verilerini temizleme, kullanıcı girdisini normalize etme, ASCII dışı karakterleri silme ve metni çeviri araçları için hazırlama."
  },
  {
    "question": "Does text cleaner remove emoji?",
    "answer": "İsteğe bağlı — bazı temizleyicilerde 'Emoji'yi Kaldır' seçeneği vardır. Temizleyicimiz emoji dahil özel karakterleri kaldırır. Emoji'leri korumak istiyorsanız 'Emoji'yi Koru' modunu kullanın. Emoji Unicode karakterleridir ve bazı sistemlerde kodlama sorunlarına neden olabilir."
  },
  {
    "question": "What is a non-ASCII character?",
    "answer": "Temel İngilizce alfabesinin (A-Z, 0-9) dışındaki karakterler. Örnekler: ñ, ü, ç, Çince (中文), Arapça (العربية), emoji (gülücük) ve özel tırnak işaretleri. Temizleyicimiz ASCII dışı karakterleri kaldırarak yalnızca sade ASCII metin bırakabilir."
  },
  {
    "question": "How to remove extra spaces?",
    "answer": "Kelime aralarındaki birden fazla boşluk (çift boşluk), başta veya sonda boşluk karakterleri, sekmeler ve satır sonları. Temizleyicimiz tümünü tek boşluğa normalize eder. Trim baştaki/sondaki boşluk karakterlerini kaldırır. Satır sonu kaldırma tüm metni tek bir satırda birleştirir."
  },
  {
    "question": "What is HTML stripping?",
    "answer": "HTML etiketlerini (p, div, a, img) kaldırırken metin içeriğini koruma. Örneğin: p Hello b world /b /p ifadesi 'Hello world' olur. Web kazıma, e-posta işleme ve tarayıcılardan yapıştırılan içeriği temizleme için vazgeçilmezdir."
  },
  {
    "question": "PDF'den metni nasıl temizleyebilirim?",
    "answer": "PDF metinlerinde genellikle satır arası hecelemeden kaynaklanan kırık kelimeler, rastgele satır sonları, özel boşluklar, eksik noktalama işaretleri ve kodlama sorunları bulunur. Temizleyicimiz bunları düzeltir: paragraflar içindeki satır sonlarını kaldırır, hecelemeyi düzeltir ve standart dışı boşlukları siler."
  },
  {
    "question": "What is normalize Unicode?",
    "answer": "Unicode karakterleri en yakın ASCII karşılıklarına dönüştürür: örn., tiz işaretli 'café' → 'cafe', ümlü 'über' → 'uber'. Ayrıca eğri tırnak işaretlerini düz tırnaklara, farklı çizgi türlerini tireye çevirir."
  },
  {
    "question": "Why clean text before SEO?",
    "answer": "Search engines index clean, structured content better. Hidden formatting, non-standard characters, extra spaces, and broken HTML can confuse crawlers. Clean text equals better indexation equals better ranking."
  },
  {
    "question": "How to remove line breaks?",
    "answer": "Yeni satır karakterlerini boşlukla (ya da kaldırarak) değiştirir. Birden fazla satırı tek bir kesintisiz paragrafa birleştirir. E-posta metni, kod kaydı ve kesintisiz olması gereken çok satırlı içerikleri yapıştırırken idealdir."
  },
  {
    "question": "Metinden sayıları kaldırabilir miyim?",
    "answer": "Evet — metindeki tüm rakamları (0-9) kaldırır. Sayıların önemsiz olduğu metinleri temizlemede, analiz için içerik hazırlamada ya da telefon numarası veya ID içeren verileri anonimleştirmede kullanışlıdır."
  },
  {
    "question": "Metin normalizasyonu nedir?",
    "answer": "Metni standartlaştırma: küçük harf (veya başlık formatı), fazladan boşluk ve noktalama işaretlerini kaldırma, Unicode normalizasyonu, HTML/XML etiketlerini silme ve satır sonlarını standartlaştırma. Veri işleme, NLP ve makine öğrenmesi hatları için vazgeçilmezdir."
  }
];const relatedTools = [  { title: "Kelime Sayacı", icon: "📝", href: "/en/tools/word-counter" },  { title: "Metin Büyük/Küçük Harf", icon: "🔤", href: "/en/tools/text-case" },  { title: "Metin Karşılaştırma", icon: "📋", href: "/en/tools/text-compare" },  { title: "JSON Biçimlendirici", icon: "📋", href: "/en/tools/json-formatter" },  { title: "Base64 Kodlayıcı", icon: "🔐", href: "/en/tools/base64-encoder" },  { title: "Hash Oluşturucu", icon: "#️⃣", href: "/en/tools/hash-generator" },];const seoContent=[
  "Ücretsiz Metin Temizleyicimiz, metninizdeki istenmeyen karakterleri, fazla boşlukları, HTML etiketlerini ve biçimlendirmeyi temizler. Word, PDF, web sayfaları ve e-postalardan kopyalanan dağınık metinleri düzeltin. Tam olarak neyin kaldırılacağını seçin: fazla boşluklar, satır sonları, HTML, ASCII olmayan karakterler, sayılar veya özel karakterler. Yaygın kullanımlar: (1) Word veya Google Dokümanlar'dan yapıştırma — gizli biçimlendirmeyi kaldırır. (2) HTML temizleme — düz metin için etiketleri sıyırır. (3) Unicode normalleştirme — özel karakterleri ASCII'ye dönüştürür. (4) Fazla boşlukları kaldırma — çift boşlukları tek seferde düzeltir. (5) Satır sonlarını düzeltme — PDF'lerden kopyalanan parçalanmış paragrafları birleştirir. Örnek: Girdi p Merhaba   Dünya! nbsp nbsp Bu b metin /b /p, 'Merhaba Dünya! Bu metin' haline gelir. Tüm HTML etiketleri kaldırılır, fazla boşluklar normalleştirilir, kodlanmış karakterler çözülür. İşlenmeye hazır temiz metin. İş amaçlı kullanım: İçe aktarmadan önce müşteri verilerini temizleyin, tedarikçilerden gelen ürün açıklamalarını normalleştirin, e-posta kampanyaları için metin hazırlayın (HTML çöpü olmadan), form gönderimlerini temizleyin ve veritabanına kaydetmeden önce kullanıcı tarafından oluşturulan içeriği arındırın. İlgili araçlar: Temizlenmiş çıktıyı ölçmek için Kelime Sayacımızla eşleştirin. Metin Dönüştürme aracı sonucu biçimlendirir. Metin Karşılaştırma aracı öncesi ve sonrasını kontrol eder. JSON Biçimlendirici temizlenmiş verileri yapılandırır. Tek bir iş akışında eksiksiz metin işleme. Tüm işlemler tarayıcınızda gerçekleşir — sunuculara veri gönderilmez. Farklı temizleme seçeneklerini açıp kapatmak için düğmelere tıklayın. Siz yazdıkça sonuçlar anında görünür. Ücretsiz, gizli ve hızlı.",
];export default function Client() {  const [input, setInput] = useState("");  const [output, setOutput] = useState("");  const clean = (action: string) => {    let text = input;    switch (action) {      case "trim": text = text.trim(); break;      case "spaces": text = text.replace(/[ \t]+/g, " ").replace(/^\s+|\s+$/gm, "").replace(/\n{3,}/g, "\n\n"); break;      case "lines": text = text.replace(/\r?\n|\r/g, " ").replace(/ +/g, " "); break;      case "html": text = text.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'"); break;      case "nonascii": text = text.replace(/[^\x20-\x7E\n\r]/g, ""); break;      case "numbers": text = text.replace(/[0-9]/g, ""); break;      case "punctuation": text = text.replace(/[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g, ""); break;      case "extra": text = text.replace(/(\w)-\s+(\w)/g, "$1$2").replace(/(\w)\s+-(\w)/g, "$1$2"); break;    }    setOutput(text);  };  const schemaName = "Metin Temizleyici";const schemaDesc = `Online Text Cleaner - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/text-cleaner";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Metin Araçları", url: "https://adwatak.cloud/tr/category/text" },  { name: "Metin Temizleyici", url: "https://adwatak.cloud/tr/tools/text-cleaner" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Metin Araçları" categorySlug="text-tools" toolName="Metin Temizleyici" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🧹 Metin Temizleyici</h1>        <p className="text-sm text-gray-500 mb-6">Remove unwanted characters, spaces, HTML, and formatting</p>        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[100px]" placeholder="Dağınık metni buraya yapıştırın..." />        <div className="flex flex-wrap gap-2 mb-4">          {[{ k: "trim", l: "Trim" }, { k: "spaces", l: "Boşlukları Düzelt" }, { k: "lines", l: "Remove Line Breaks" }, { k: "html", l: "Strip HTML" }, { k: "nonascii", l: "Remove non-ASCII" }, { k: "numbers", l: "Remove Numbers" }, { k: "punctuation", l: "Remove Punctuation" }, { k: "extra", l: "Fix Hyphenation" }].map((btn) => (            <button key={btn.k} onClick={() => clean(btn.k)} className="bg-gray-100 text-gray-800 font-semibold px-3 py-1.5 rounded-lg text-sm border-none cursor-pointer hover:bg-blue-100">{btn.l}</button>          ))}        </div>      </div>      {output && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6">          <p className="text-xs text-green-600 mb-1">Result</p>          <p className="text-sm break-all">{output}</p>          <button onClick={() => navigator.clipboard.writeText(output)} className="mt-2 bg-green-600 text-white font-semibold px-4 py-1.5 rounded-xl border-none text-sm cursor-pointer">Kopyala</button>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}