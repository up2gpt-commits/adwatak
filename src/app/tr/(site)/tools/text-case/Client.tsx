"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Metin harf dönüşümü nedir?",
    "answer": "Metni farklı büyük/küçük harf stilleri arasında dönüştürme: UPPERCASE, lowercase, Title Case, Sentence case, aLtErNaTiNg CaSe ve daha fazlası. Araçımız, ihtiyaç duyduğunuz herhangi bir biçime metni tek tıklamayla anında dönüştürür."
  },
  {
    "question": "BÜYÜK HARF ne zaman kullanılır?",
    "answer": "Kısaltmalar (USA, NASA), vurgu amaçlı başlıklar, uyarı etiketleri ve bazı hukuki muafiyet beyanları. Gövde metinlerinde kullanmaktan kaçının (okuması zor, bağırmak gibi hissettirir). E-postalarda BÜYÜK HARF kullanımı saldırgan olarak algılanır."
  },
  {
    "question": "Title Case ne zaman kullanılır?",
    "answer": "Kitap adları (The Great Gatsby), makale başlıkları (10 Ways to Improve SEO), şarkı isimleri, film adları ve bölüm başlıkları. Ana kelimeler büyük harfle, yardımcı kelimeler (and, the, of, in) küçük harfle yazılır. AP Style ile Chicago Manual of Style kurallar bakımından farklılık gösterir."
  },
  {
    "question": "Sentence case ne zaman kullanılır?",
    "answer": "Çoğu gövde metni — ilk kelime büyük harfle, kalanı küçük harfle. E-posta konu satırları, blog gönderisi alt başlıkları (Title Case değilse), profesyonel belgeler. Okunabilir İngilizce içeriğin standardı."
  },
  {
    "question": "What is alternating case?",
    "answer": "aLtErNaTiNg CaSe — her harf sırayla büyük/küçük olarak yazılır. Kullanım alanları: internet kültüründe alay ('WhAt ArE yOu TaLkInG aBoUt?'), stilize kullanıcı adları ve tasarım vurguları. Ayrıca 'studly caps' veya 'sponge case' (SpongeBob meme) olarak da bilinir."
  },
  {
    "question": "What is camelCase?",
    "answer": "Boşluk bırakılmadan birleştirilen kelimeler; ilk kelime hariç her kelime büyük harfle başlar: 'camelCaseExample'. Kullanım alanları: JavaScript değişken adları, Java metot adları, JSON anahtarları. Sınıf adları için PascalCase (tüm kelimeler büyük harfle): 'MyClassName'."
  },
  {
    "question": "What is snake_case?",
    "answer": "Alt çizgiyle ayrılmış, tümü küçük harfle yazılmış kelimeler: 'this_is_snake_case'. Kullanım alanları: Python değişken adları, Linux dosya adları, veritabanı sütun adları ve API uç noktaları. Ruby, Python ve C++ dilinde yaygın olarak kullanılır."
  },
  {
    "question": "What is kebab-case?",
    "answer": "Words separated by hyphens, all lowercase: 'this-is-kebab-case'. Used in: URL slugs (/my-blog-post), CSS class names (font-size), HTML attributes (data-attribute), and file names. Hyphens improve readability."
  },
  {
    "question": "Why use consistent text case?",
    "answer": "Kod tutarlılığı (lintler büyük/küçük harf kurallarını uygular), profesyonel yazım standartları, SEO (URL slug biçimi önemlidir), marka kılavuzları (bazı markalar tümü küçük harf kullanır) ve okunabilirlik. Tutarsız harf durumu = profesyonellikten uzak."
  },
  {
    "question": "Word/Google Docs'ta harf durumunu nasıl dönüştürürsünüz?",
    "answer": "Word: metni seçin, Shift+F3 seçenekleri döndürür. Google Docs: Biçim > Metin > Büyük Küçük Harf > bir seçenek belirleyin. Çevrimiçi aracımız daha hızlı çalışır — yapıştırın, tıklayın, kopyalayın — yazılım kısayollarına gerek yok."
  },
  {
    "question": "URL'lerde büyük küçük harf durumu ne?",
    "answer": "URL'ler bazı sunucularda büyük/küçük harf duyarlıdır. Standart: tamamı küçük harf ve tire (kebab-case). 'My Blog Post.html' Linux sunucularda 404 verebilir. Güvenilirlik ve SEO tutarlılığı için her zaman küçük harf URL kullanın."
  },
  {
    "question": "How does case affect readability?",
    "answer": "Karışık harf (Cümle/Başlık) ALL CAPS'ten %13 daha hızlı okunur. lowercase, şekil tanıma düşüşü nedeniyle Title Case'ten %5 daha yavaştır. ALL CAPS = bağırma. Title Case = resmi. lowercase = samimi. Bağlama göre seçin."
  }
];const relatedTools = [  { title: "Kelime Sayacı", icon: "📝", href: "/en/tools/word-counter" },  { title: "Metin Temizleyici", icon: "🧹", href: "/en/tools/text-cleaner" },  { title: "Metin Karşılaştırma", icon: "📋", href: "/en/tools/text-compare" },  { title: "Sayıyı Yazıya Çevir", icon: "🔢", href: "/en/tools/number-to-words" },  { title: "JSON Biçimlendirici", icon: "📋", href: "/en/tools/json-formatter" },  { title: "Base64 Kodlayıcı", icon: "🔐", href: "/en/tools/base64-encoder" },];const seoContent=[
  "Ücretsiz Metin Dönüştürücümüz, metni anında BÜYÜK HARF, küçük harf, Başlık Düzeni ve daha fazlası arasında dönüştürür. Metni yazmanız veya yapıştırmanız ve istediğiniz harf düzenini seçmeniz yeterlidir. Belgeler, kod veya sosyal medya gönderileri arasında tutarlı metin biçimlendirmesine ihtiyaç duyan yazarlar, editörler ve geliştiriciler için mükemmeldir.",
];export default function Client() {  const [input, setInput] = useState("");  const [output, setOutput] = useState("");  const convert = (type: string) => {    if (!input) return;    switch (type) {      case "upper": setOutput(input.toUpperCase()); break;      case "lower": setOutput(input.toLowerCase()); break;      case "title": setOutput(input.toLowerCase().replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1))); break;      case "sentence": setOutput(input.charAt(0).toUpperCase() + input.slice(1).toLowerCase()); break;      case "alternating": setOutput(input.split("").map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join("")); break;      case "camel": setOutput(input.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())); break;      case "pascal": setOutput(input.toLowerCase().replace(/(^|[\W_]+)(\w)/g, (_, __, c) => c.toUpperCase())); break;      case "snake": setOutput(input.toLowerCase().replace(/[\W_]+/g, "_").replace(/^_|_$/g, "")); break;      case "kebab": setOutput(input.toLowerCase().replace(/[\W_]+/g, "-").replace(/^-|-$/g, "")); break;    }  };  const schemaName = "Metin Harf Dönüştürücü";const schemaDesc = `Online Text Case Converter - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/text-case";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Metin Araçları", url: "https://adwatak.cloud/tr/category/text" },  { name: "Metin Büyük/Küçük Harf", url: "https://adwatak.cloud/tr/tools/text-case" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Metin Araçları" categorySlug="text-tools" toolName="Metin Harf Dönüştürücü" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🔤 Metin Harf Dönüştürücü</h1>        <p className="text-sm text-gray-500 mb-6">Metni BÜYÜK/küçük harf, Başlık, camelCase arasında dönüştürünCase, snake_case, kebab-case</p>        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[80px]" placeholder="Dönüştürülecek metni girin..." />        <div className="flex flex-wrap gap-2 mb-4">          {[{ k: "upper", l: "BÜYÜK HARF" }, { k: "lower", l: "lowercase" }, { k: "title", l: "Title Case" }, { k: "sentence", l: "Sentence case" }, { k: "alternating", l: "aLtErNaTiNg" }, { k: "camel", l: "camelCase" }, { k: "pascal", l: "PascalCase" }, { k: "snake", l: "snake_case" }, { k: "kebab", l: "kebab-case" }].map((btn) => (            <button key={btn.k} onClick={() => convert(btn.k)} className="bg-gray-100 text-gray-800 font-semibold px-3 py-1.5 rounded-lg text-sm border-none cursor-pointer hover:bg-blue-100">{btn.l}</button>          ))}        </div>      </div>      {output && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6">          <p className="text-xs text-green-600 mb-1">Result</p>          <p className="text-lg font-bold text-green-900 break-all">{output}</p>          <button onClick={() => navigator.clipboard.writeText(output)} className="mt-2 bg-green-600 text-white font-semibold px-4 py-1.5 rounded-xl border-none text-sm cursor-pointer">Kopyala</button>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}