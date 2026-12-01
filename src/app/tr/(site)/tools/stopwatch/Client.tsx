"use client";import { useState, useRef } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Kronometre nedir?",
    "answer": "Başlat, durdur ve sıfırla kontrolleriyle geçen süreyi ölçen bir kronometre. Kronometremiz saat, dakika, saniye ve milisaniye değerlerini gösterir. Antrenman, pişirme, verimlilik (Pomodoro), deney zamanlaması ve etkinlik zamanlaması için kullanın."
  },
  {
    "question": "Tarayıcı kronometresi ne kadar doğrudur?",
    "answer": "Tarayıcı kronometreleri ~4ms hassasiyete sahiptir; ancak yoğun CPU yükü altında sapma yaşanabilir. Günlük zamanlama (pişirme, antrenman, verimlilik) için mükemmeldir. Bilimsel zamanlama (yarış sonuçları, laboratuvar deneyleri) için özel bir kronometre kullanın."
  },
  {
    "question": "What is lap time?",
    "answer": "Tur/ara süre, ana süre sayacı durdurulmadan her segmentin süresini kaydeder. 1. tur (0:15.2), 2. tur (0:14.8), 3. tur (0:16.1) vb. takip edin. Süre sayacımız, aralık antrenmanları ve yarış zamanlaması için tur kaydını destekler."
  },
  {
    "question": "Stopwatch vs countdown timer?",
    "answer": "Süre sayacı: sıfırdan yukarı sayar. Zamanlayıcı: belirlenen süreden geri sayar. Süre sayacı geçen süreyi ölçer. Zamanlayıcı süre bitince uyarı verir. İkisi de kullanışlıdır — 'ne kadar sürdü?' için süre sayacını, 'ne zaman durmalı?' için zamanlayıcıyı kullanın."
  },
  {
    "question": "Pomodoro Tekniği Nedir?",
    "answer": "25 dakika çalışma, 5 dakika mola. 4× tekrarlayın, ardından 15-30 dk mola verin. Çalışma ve mola süreleri için süre sayacı kullanın. Francesco Cirillo'nun geliştirdiği popüler üretkenlik yöntemi. Süre sayacımız Pomodoro oturumlarınızı takip eder."
  },
  {
    "question": "Egzersizlerde süre sayacını kullanabilir miyim?",
    "answer": "Evet — seriler arası dinlenme süresini takip edin (hipertrofi için 60-90 sn, güç için 3-5 dk), devre süresini ölçün, kardiyo interval'lerini kaydedin (30 sn sprint, 90 sn dinlenme) ve toplam egzersiz süresini not edin. Tur özelliği her hareketi ayrı ayrı takip eder."
  },
  {
    "question": "What's the maximum time on a stopwatch?",
    "answer": "Kronometremiz: 99 saat, 59 dakika, 59 saniye (yaklaşık 4 gün). Tarayıcı tabanlı kronometreler teknik olarak günlerce çalışabilir. Daha uzun süreler için takvim veya özel bir zamanlayıcı uygulaması kullanın."
  },
  {
    "question": "Sekmeyi kapattığınızda kronometre çalışmaya devam eder mi?",
    "answer": "Hayır — tarayıcı zamanlayıcılar sekme kapatıldığında veya cihaz uyku moduna geçtiğinde durur. Zamanlayıcı, sayfanın aktif olmasını gerektiren JavaScript'in setInterval fonksiyonunu kullanır. Arka planda zamanlama için mobil kronometre uygulaması veya özel bir zamanlayıcı kullanın."
  },
  {
    "question": "Stopwatch vs interval timer?",
    "answer": "Kronometre: tek bir geçen süre ölçümü. Interval zamanlayıcı: çalışma/dinlenme dönemlerini otomatik olarak değiştirir. HIIT antrenmanları için interval zamanlayıcı uygulaması kullanın. Genel zamanlama için tur özellikli kronometremiz işinizi görür."
  },
  {
    "question": "Verimlilik için kronometre nasıl kullanılır?",
    "answer": "Görevlerde geçirilen süreyi takip edin: başladığınızda başlatın, bitirdiğinizde durdurun. Her görevin süresini kaydedin. Gün sonunda inceleyin — zamanın gerçekten nereye gittiğini görün. 'Zaman bloklama': her blok için kronometre atayın."
  },
  {
    "question": "What is split timing?",
    "answer": "Ana zamanlayıcı çalışmaya devam ederken ara noktalarda süre kaydedin. Maraton yarışları: her milde split alın. Toplantılar: her gündem maddesinde split alın. Lap butonumuz, genel süreyi sıfırlamadan split'leri kaydeder."
  },
  {
    "question": "Can I share my stopwatch results?",
    "answer": "Kronometre sonuçları ekranda görüntülenir. Ekran görüntüsü alabilir veya süreleri manuel olarak kaydedebilirsiniz. Kronometre verileri yereldir — sunucuya yüklenmez. Sınıf içi gösterimler ve canlı etkinlik zamanlaması için idealdir."
  }
];const relatedTools = [  { title: "Yaş Hesaplama", icon: "🎂", href: "/en/tools/age-calculator" },  { title: "Rastgele Sayı", icon: "🎲", href: "/en/tools/random-number" },  { title: "Kelime Sayacı", icon: "📝", href: "/en/tools/word-counter" },  { title: "Kalori Hesaplama", icon: "🔥", href: "/en/tools/calorie-calculator" },  { title: "BMI Hesaplama", icon: "⚖️", href: "/en/tools/bmi-calculator" },  { title: "QR Kod Oluşturucu", icon: "📱", href: "/en/tools/qr-generator" },];const seoContent=[
  "Ücretsiz çevrimiçi kronometremiz, milisaniye hassasiyetinde geçen süreyi ölçer.",
  "Başlat, durdur, tur ve sıfırla — hepsi temiz, sezgisel kontrollerle.",
  "Egzersiz, yemek pişirme, üretkenlik takibi, sınıf zamanlaması ve hassas zaman ölçümü gerektiren her türlü aktivite için mükemmeldir.",
  "Özellikler:",
  "(1) Saat:dakika:saniye.milisaniye gösteren büyük ekran.",
  "(2) Başlat/Durdur geçiş düğmesi.",
  "(3) Tur kaydı — sıfırlamadan bölümleri takip edin.",
  "(4) Sıfıra sıfırlama.",
  "(5) Tarayıcısı olan her cihazda çalışır — uygulama yüklemeye gerek yok.",
  "Nasıl kullanılır:",
  "Zamanlamayı başlatmak için Başlat'a tıklayın.",
  "Bölünmüş zamanı kaydetmek için Tur'a tıklayın (aralıklı antrenman, podcast bölümleri, toplantı gündem maddeleri için kullanın).",
  "Duraklatmak için Durdur'a tıklayın.",
  "Temizlemek için Sıfırla'ya tıklayın.",
  "Tur süreleri, inceleme için ana ekranın altında birikir.",
  "Üretkenlik ipucu: Zaman takibi için kronometreyi kullanın — her görevin başında başlatın, süreyi kaydedin ve desenleri inceleyin.",
  "Pomodoro Tekniği ile birleştirin: 25 dk odaklan → tur kaydet → 5 dk mola. 4 kez tekrarlayın, ardından daha uzun mola.",
  "İlgili: Kilometre taşı zamanlaması için Yaş Hesaplayıcımızla eşleştirin.",
  "Rastgele aralık oluşturma için Rastgele Sayı Üretici.",
  "Egzersiz kalori tahmini için Kalori Hesaplayıcımız.",
  "Fitness ilerleme takibi için VKİ Hesaplayıcı.",
  "Basit, hızlı ve ücretsiz — kayıt yok, izleme yok.",
  "Kronometre tamamen tarayıcınızda çalışır.",
  "Başlat'a tıklayın ve başlayın.",
];export default function Client() {  const [time, setTime] = useState(0);  const [running, setRunning] = useState(false);  const [laps, setLaps] = useState<string[]>([]);  const intervalRef = useRef<NodeJS.Timeout | null>(null);  const format = (ms: number) => {    const h = Math.floor(ms / 3600000);    const m = Math.floor((ms % 3600000) / 60000);    const s = Math.floor((ms % 60000) / 1000);    const ml = ms % 1000;    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}.${Math.floor(ml / 10).toString().padStart(2, "0")}`;  };  const start = () => {    if (running) return;    setRunning(true);    const startTime = Date.now() - time;    intervalRef.current = setInterval(() => setTime(Date.now() - startTime), 10);  };  const stop = () => {    if (!running) return;    setRunning(false);    if (intervalRef.current) clearInterval(intervalRef.current);  };  const lap = () => {    if (running) setLaps(prev => [format(time), ...prev]);  };  const reset = () => {    stop();    setTime(0);    setLaps([]);  };  const schemaName = "⏱ Kronometre";const schemaDesc = `Online ⏱ Stopwatch - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/stopwatch";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Other Tools", url: "https://adwatak.cloud/tr/category/daily" },  { name: "⏱ Stopwatch", url: "https://adwatak.cloud/tr/tools/stopwatch" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Diğer Araçlar" categorySlug="utility-tools" toolName="Kronometre" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6 text-center">        <h1 className="text-2xl font-extrabold mb-1">⏱️ Kronometre</h1>        <p className="text-sm text-gray-500 mb-6">Simple, precise stopwatch with lap recording</p>        <div className="text-5xl font-mono font-bold text-gray-900 mb-8 py-4 bg-gray-50 rounded-xl">{format(time)}</div>        <div className="flex gap-3 justify-center">          <button onClick={running ? stop : start} className={`text-white font-bold px-6 py-3 rounded-xl border-none text-lg cursor-pointer ${running ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}>{running ? "■ Durdur" : "▶ Başlat"}</button>          <button onClick={lap} disabled={!running} className="bg-blue-500 text-white font-bold px-6 py-3 rounded-xl border-none text-lg disabled:opacity-30 cursor-pointer">⏱️ Tur</button>          <button onClick={reset} className="bg-gray-500 text-white font-bold px-6 py-3 rounded-xl border-none text-lg cursor-pointer">↺ Sıfırla</button>        </div>      </div>      {laps.length > 0 && (        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">          <h3 className="font-bold mb-2">Lap Times</h3>          {laps.map((l, i) => (            <div key={i} className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm">              <span className="text-gray-500">Lap {laps.length - i}</span>              <span className="font-mono">{l}</span>            </div>          ))}        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}