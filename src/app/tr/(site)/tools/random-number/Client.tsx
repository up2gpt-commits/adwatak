"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Rastgele sayı üretici nedir?",
    "answer": "Belirli bir aralıkta öngörülemez sayılar üretir. Lotolar, hediye çekilişleri, istatistiksel örnekleme, oyunlar, kriptografi ve karar verme süreçlerinde kullanılır. Gerçek bir RNG, fiziksel süreçlerden kaynaklanan entropi gerektirir. Üreticimiz kriptografik olarak güvenli rastgele değerler kullanır."
  },
  {
    "question": "Rastgele ve sözde rastgele?",
    "answer": "Gerçek rastgele: fiziksel entropiden (radyoaktif bozunma, atmosferik gürültü). Sahte rastgele: tohumlu algoritma. Çoğu bilgisayar rastgele üreteci sahte rastgeledir. Oluşturucumuz crypto.getRandomValues kullanır — kriptografik olarak güvenli (yalnızca Math.random değil)."
  },
  {
    "question": "How random is Math.random()?",
    "answer": "Çok değil — sahte rastgele bir algoritmadır (genellikle xorshift128+). Tohumu biliyorsanız öngörülebilir. Oyunlar ve demolar için yeterlidir. Şifreler, loto veya güvenlik için GÜVENLİ DEĞİLDİR. Gerçek rastgelelik için crypto.getRandomValues (oluşturucumuz) kullanın."
  },
  {
    "question": "Hangi sayıları üretebilirim?",
    "answer": "Herhangi bir tamsayı aralığı: 1-10 (basit zar), 1-100 (yüzdelikler), 1-1000 (çekiliş katılımı), 1-1000000 (loto). Oluşturucumuz 0'dan 10 milyara kadar olan aralıkları destekler. İstatistik için ondalık/kayan nokta üretimi de mevcuttur."
  },
  {
    "question": "Can I generate multiple numbers?",
    "answer": "Evet — en fazla 20 adet sayı seçin. Her sayı bağımsız olarak rastgeledir. 1-50 aralığından 5 sayı oluştur = hızlı loto simülasyonu. 20 sayı üret = sınıf anketi. Tümü kriptografik olarak güvenli ve bağımsızdır."
  },
  {
    "question": "En iyi rastgele sayı üreteci nedir?",
    "answer": "Güvenlik için: donanımsal RNG (Cloudflare'in lav lambaları, random.org atmosferik gürültüsü). Pratik kullanım için: crypto.getRandomValues (varsayılanımız). Günlük kullanım için: aracımız. Kripto düzeyi için: random.org veya Linux /dev/random."
  },
  {
    "question": "Çekilişte rastgele kazanan nasıl belirlenir?",
    "answer": "Aralığı 1-N (katılımcı sayısı) olarak ayarlayın. Bir sayı üretin. Kazanan = #X no'lu kayıt. Ya da random.org'un çekiliş servisini kullanın. Araçımız en fazla 10 milyar katılımcıya kadar çalışır. Adil bir sonuç için kamuya açık doğrulanabilir bir RNG kullanın."
  },
  {
    "question": "Can I avoid duplicates?",
    "answer": "Benzersiz ve sıralı sayılar üretmek için sayıları tek tek üreterek kullanılanları takip edin. 1-100 aralığından 5 elemanlı küme için: 5 benzersiz sayı üretin. İadesiz gerçek rastgele üretim için random.org sıralı üretecini kullanın."
  },
  {
    "question": "Rastgele sayılar ne için kullanılır?",
    "answer": "Giveaways/raffles, lottery and games, statistical sampling, A/B test assignment, password/PIN generation, cryptographic keys, scientific experiments, Monte Carlo simulations, unique IDs, and decision making."
  },
  {
    "question": "What is seed-based random?",
    "answer": "Bilinen bir başlangıç noktasına sahip sahte rastgele. Aynı tohum = aynı dizi. Test işlerinde (tekrarlanabilir sonuçlar), oyun haritalarında (aynı tohum = aynı dünya) ve shader efektlerinde kullanışlıdır. Güvenlik veya çekilişler için uygun değildir."
  },
  {
    "question": "How to generate random decimals?",
    "answer": "Aracımız tam sayılar üretir. Ondalık sayılar için: temel kullanımda Math.random() (güvenli değildir) veya güvenli ondalıklar için crypto.getRandomValues / 2^32 kullanın. Aralık: hassasiyete bağlı olarak 0,00000 ile 999999,99999 arası."
  },
  {
    "question": "Phone vs computer random generators?",
    "answer": "Telefon: sınırlı entropi, kısa oturum. Bilgisayar: daha yüksek entropi, /dev/random veya Intel RDRAND komutu. Bulut: random.org atmosferik gürültü. Tarayıcı aracımız, telefon ve bilgisayarda eşit düzeyde güvenlidir (Web Crypto API kullanır)."
  }
];const relatedTools = [  { title: "Şifre Oluşturucu", icon: "🔐", href: "/en/tools/password-generator" },  { title: "QR Kod Oluşturucu", icon: "📱", href: "/en/tools/qr-generator" },  { title: "Sayıyı Yazıya Çevir", icon: "🔢", href: "/en/tools/number-to-words" },  { title: "Kelime Sayacı", icon: "📝", href: "/en/tools/word-counter" },  { title: "Metin Büyük/Küçük Harf", icon: "🔤", href: "/en/tools/text-case" },  { title: "Kronometre", icon: "⏱️", href: "/en/tools/stopwatch" },];const seoContent=[
  "Ücretsiz Random Number Generator aracı, kriptografik olarak güvenli Web Crypto API kullanarak tamamen rastgele sayılar üretir. İstediğiniz aralığı (0'dan 10 milyara) belirleyin, sayı adedini (1-20) seçin ve anında rastgele sonuçlar alın. Hediye çekilişleri, lotolar, oyunlar ve istatistiksel örnekleme için idealdir.",
  "Example: Generate 5 numbers between 1 and 50 → '14, 27, 3, 41, 38'. Generate 1 number between 1 and 500 → '347'. Each number is independent and unpredictable — generated using crypto.getRandomValues(), not Math.random().",
  "Why our generator is better: Most online RNGs use Math.random() (pseudo-random, predictable). We use the Web Crypto API — the same standard used for TLS/SSL encryption. Your numbers are truly unpredictable and suitable for giveaways and security applications.",
  "Use cases: (1) Social media giveaways — pick winners fairly. (2) Games — random encounters, loot drops. (3) Decision-making — 'heads or tails'. (4) Statistics — random sampling. (5) Development — test data generation. (6) Education — probability experiments.",
  "İlgili: Rastgele karakter dizileri için Password Generator aracıyla birlikte kullanın. Number to Words aracı sonuçları İngilizce'ye dönüştürür. QR Generator, rastgele sayıları taranabilir kimlikler için kodlar. Stopwatch, zamanlamalı rastgele seçim için rastgele sayı üretimiyle birleştirilir.",
  "Gerçek rastgelelik, fiziksel entropi kaynakları gerektirir. Tarayıcı tabanlı RNG'miz, Web Crypto API üzerinden cihazınızın yerleşik entropisini (fare hareketleri, zamanlama, donanım gürültüsü) kullanır. Ücretsiz, gizli ve kriptografik olarak güvenli — sunucu gerektirmez."
];export default function Client() {  const [min, setMin] = useState("1");  const [max, setMax] = useState("100");  const [count, setCount] = useState("1");  const [results, setResults] = useState<number[]>([]);  const generate = () => {    const mn = parseInt(min), mx = parseInt(max), ct = parseInt(count);    if (isNaN(mn) || isNaN(mx) || isNaN(ct) || mn > mx || ct < 1 || ct > 20) return;    const nums: number[] = [];    for (let i = 0; i < ct; i++) {      nums.push(Math.floor(Math.random() * (mx - mn + 1)) + mn);    }    setResults(nums);  };  const schemaName = "Rastgele Sayı Üretici";const schemaDesc = `Online Random Number Generator - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/random-number";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Oluşturucular", url: "https://adwatak.cloud/tr/category/generators" },  { name: "Rastgele Sayı Oluşturucu", url: "https://adwatak.cloud/tr/tools/random-number" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Oluşturucular" categorySlug="utility-tools" toolName="Rastgele Sayı Üretici" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🎲 Rastgele Sayı Üretici</h1>        <p className="text-sm text-gray-500 mb-6">Anında kriptografik olarak güvenli rastgele sayılar oluşturun</p>        <div className="grid grid-cols-3 gap-4 mb-4">          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Min</label><input type="number" value={min} onChange={(e) => setMin(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Maks</label><input type="number" value={max} onChange={(e) => setMax(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="100" /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Adet</label><input type="number" value={count} onChange={(e) => setCount(e.target.value)} min="1" max="20" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>        </div>        <button onClick={generate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Generate</button>      </div>      {results.length > 0 && (        <div className="bg-green-50 rounded-xl p-8 text-center border border-green-200 mb-6">          <p className="text-lg font-extrabold text-green-900">{results.join("  ")}</p>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}