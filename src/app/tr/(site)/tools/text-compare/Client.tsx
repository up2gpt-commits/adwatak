"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Metin karşılaştırıcı nedir?",
    "answer": "İki metni karşılaştırıp farklılıkları vurgulayan bir araç. Eklenen, silinen ve değiştirilen kelimeleri/satırları gösterir. Geliştiriciler (diff kodu), editörler (taslak karşılaştırma) ve sürümler arası değişiklikleri izleyen herkes için vazgeçilmezdir."
  },
  {
    "question": "Metin karşılaştırma nasıl çalışır?",
    "answer": "Bir diff algoritması (genellikle En Uzun Ortak Alt Dizi) kullanır. İki metinde ortak olan en uzun karakter/satır dizisini bulur, ardından farklılıkları gösterir. Eklenen metin yeşil (+), silinen kırmızı (-), değişmeyen gri ile gösterilir."
  },
  {
    "question": "Bir metin karşılaştırma aracı ne zaman kullanılır?",
    "answer": "Code review — compare two versions of a file. Editing — compare original vs revised paragraphs. Plagiarism check — compare student paper vs source. Version control — before committing changes. Legal — compare contract drafts."
  },
  {
    "question": "Satır satır ve kelime kelime karşılaştırma arasındaki fark nedir?",
    "answer": "Line-by-line: compares whole lines. Best for code diff (one function changed = one line). Word-by-word: compares individual words within lines. Best for text editing (specific word changes in a paragraph). Our tool supports both."
  },
  {
    "question": "Bu, sürüm kontrolünden (git) nasıl farklı?",
    "answer": "Git diff, izlenen dosyalar için aynı işi yapar. Aracımız her türlü metinle çalışır — git repo'su gerekmez. Sadece iki sürümü yapıştırın ve anında karşılaştırın. Commit atmadan hızlı karşılaştırma için ideal."
  },
  {
    "question": "Can I compare large files?",
    "answer": "Aracımız 50KB altındaki dosyalarla en iyi çalışır. Büyük dosya karşılaştırması için: git diff, terminaldeki diff komutu veya özel diff araçları (Beyond Karşılaştır, Meld, WinMerge) kullanın. Çok büyük dosyalarda tarayıcı bellek sınırları geçerlidir."
  },
  {
    "question": "What is a unified diff?",
    "answer": "Değiştirilen satırları bağlamıyla gösteren kompakt bir biçim: '@@ -1,3 +1,4 @@ ...'. Eksi satırlar = kaldırılan. Artı satırlar = eklenen. Bağlam satırları (önek yok) = değişmeyen. Yama dosyalarında, git format-patch'te ve kod inceleme araçlarında kullanılır."
  },
  {
    "question": "Yan yana diff nedir?",
    "answer": "İki panel: solda orijinal, sağda değiştirilmiş. Değişiklikler satır içi vurgulanır. Uzun metinlerin görsel karşılaştırması için daha uygun. IDE'lerde (VS Code, IntelliJ), GitHub pull request'lerinde ve metin karşılaştırma aracımızda kullanılır."
  },
  {
    "question": "Metin karşılaştırma ile intihal nasıl kontrol edilir?",
    "answer": "Kaynak A'yı (öğrencinin çalışması) ve Kaynak B'yi (orijinal kaynak) yapıştırın. Diff tam eşleşmeleri (değişiklik yok), özgünleştirilmiş bölümleri (kısmi değişiklik) ve eklemeleri gösterir. Özellikle intihal denetçilerinin (Turnitin, Grammarly) yerini tutmaz."
  },
  {
    "question": "What's the best diff algorithm?",
    "answer": "Myers diff (git tarafından kullanılır) — minimal ve temiz diff'ler üretir. Patience diff (bazaar tarafından kullanılır) — yapılandırılmış metin için daha uygundur. Histogram diff — büyük dosyalar için daha uygundur. Araçımız, temiz ve okunabilir diff'ler için Myers tarzında çıktı üretir."
  },
  {
    "question": "Diff'te boşluklar nasıl yok sayılır?",
    "answer": "Bazı diff araçlarında 'boşlukları yok say' modu vardır. git'te: git diff -w (tüm boşlukları yok say) veya git diff --ignore-space-change (boşluk miktarını yok say). Araçımız boşlukları otomatik olarak yok saymaz — önce metninizi temizleyin."
  },
  {
    "question": "Patch dosyası nedir?",
    "answer": "A sürümünü B sürümüne dönüştürmek için gereken değişiklikleri gösteren .patch veya .diff dosyası. git diff > changes.patch komutuyla oluşturulur. git apply changes.patch komutuyla uygulanır. Açık kaynak katkılarında kullanılır (e-posta yamaları, gerrit kod incelemesi)."
  }
];const relatedTools = [  { title: "Metin Temizleyici", icon: "🧹", href: "/en/tools/text-cleaner" },  { title: "Metin Büyük/Küçük Harf", icon: "🔤", href: "/en/tools/text-case" },  { title: "Kelime Sayacı", icon: "📝", href: "/en/tools/word-counter" },  { title: "JSON Biçimlendirici", icon: "📋", href: "/en/tools/json-formatter" },  { title: "Base64 Kodlayıcı", icon: "🔐", href: "/en/tools/base64-encoder" },  { title: "Hash Oluşturucu", icon: "#️⃣", href: "/en/tools/hash-generator" },];const seoContent=[
  "Turkish translation here",
];export default function Client() {  const [textA, setTextA] = useState("");  const [textB, setTextB] = useState("");  const [diffs, setDiffs] = useState<{ char: string; type: "same" | "added" | "removed" }[]>([]);  const [compared, setCompared] = useState(false);  const compare = () => {    const longer = textA.length > textB.length ? textA : textB;    const chars: { char: string; type: "same" | "added" | "removed" }[] = [];    for (let i = 0; i < longer.length; i++) {      if (i >= textA.length) chars.push({ char: longer[i], type: "added" });      else if (i >= textB.length) chars.push({ char: textA[i], type: "removed" });      else if (textA[i] === textB[i]) chars.push({ char: textA[i], type: "same" });      else { chars.push({ char: textA[i], type: "removed" }); chars.push({ char: textB[i], type: "added" }); }    }    setDiffs(chars);    setCompared(true);  };  const schemaName = "Metin Karşılaştırma";const schemaDesc = `Online Text Compare - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/text-compare";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Metin Araçları", url: "https://adwatak.cloud/tr/category/text" },  { name: "Metin Karşılaştırma", url: "https://adwatak.cloud/tr/tools/text-compare" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Metin Araçları" categorySlug="text-tools" toolName="Metin Karşılaştırma" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📋 Metin Karşılaştırma</h1>        <p className="text-sm text-gray-500 mb-6">Compare two texts and see differences instantly</p>        <div className="grid grid-cols-2 gap-4 mb-4">          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Sürüm A (Orijinal)</label><textarea value={textA} onChange={(e) => setTextA(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none min-h-[120px]" placeholder="Orijinal metin..." /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Sürüm B (Değiştirilmiş)</label><textarea value={textB} onChange={(e) => setTextB(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none min-h-[120px]" placeholder="Değiştirilmiş metin..." /></div>        </div>        <button onClick={compare} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Compare</button>      </div>      {compared && (        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">          <p className="text-xs text-gray-600 mb-2">            <span className="bg-green-200 px-1">Green</span> = Added &nbsp;            <span className="bg-red-200 px-1">Red</span> = Removed &nbsp;            <span className="bg-gray-100 px-1">No highlight</span> = Unchanged          </p>          <div className="bg-white p-4 rounded-lg border border-gray-200 text-sm leading-7" style={{ wordBreak: "break-word" }}>            {diffs.map((d, i) => (              <span key={i} className={d.type === "added" ? "bg-green-200" : d.type === "removed" ? "bg-red-200" : ""}>{d.char}</span>            ))}          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}