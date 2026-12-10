"use client";

import { useState, useEffect } from "react";
import StructuredData, {
  faqSchema,
  breadcrumbSchema,
  howToSchema,
} from "./StructuredData";
import Breadcrumb from "./Breadcrumb";
import ShareButtons from "./ShareButtons";
import FAQSection from "./FAQSection";
import RelatedTools from "./RelatedTools";
import SEOContent from "./SEOContent";

export type GoldCurrencyLocale = "tr" | "id" | "fr";

function fmt(n: number, digits = 2) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

interface KaratPrice {
  karat: number;
  usd: number;
  sar: number;
  egp: number;
}

interface GoldData {
  priceUsdPerOz: number;
  pricePerGram24k: { usd: number; sar: number; egp: number };
  karatPrices: KaratPrice[];
  fx: {
    usdToSar: number;
    usdToEgp: number;
    bankUsdToEgp?: number;
    goldPremiumEgp?: number;
  };
  updatedAt: string;
}

interface RateRow {
  code: string;
  rate: number;
}

interface FxData {
  base: string;
  date: string;
  rates: RateRow[];
  updatedAt: string;
}

interface HistoryEntry {
  date: string;
  price: number;
}

type TabType = "gold" | "currency" | "history";

const CURRENCY_META: Record<GoldCurrencyLocale, Record<string, string>> = {
  tr: {
    egp: "Mısır Lirası",
    sar: "Suudi Riyali",
    aed: "BAE Dirhamı",
    kwd: "Kuveyt Dinarı",
    qar: "Katar Riyali",
    jod: "Ürdün Dinarı",
    mad: "Fas Dirhemi",
    dzd: "Cezayir Dinarı",
    tnd: "Tunus Dinarı",
    iqd: "Irak Dinarı",
    try: "Türk Lirası",
    eur: "Euro",
    gbp: "İngiliz Sterlini",
    idr: "Endonezya Rupiası",
  },
  id: {
    egp: "Pound Mesir",
    sar: "Riyal Saudi",
    aed: "Dirham UEA",
    kwd: "Dinar Kuwait",
    qar: "Riyal Qatar",
    jod: "Dinar Yordania",
    mad: "Dirham Maroko",
    dzd: "Dinar Aljazair",
    tnd: "Dinar Tunisia",
    iqd: "Dinar Irak",
    try: "Lira Turki",
    eur: "Euro",
    gbp: "Pound Sterling",
    idr: "Rupiah Indonesia",
  },
  fr: {
    egp: "Livre Égyptienne",
    sar: "Riyal Saoudien",
    aed: "Dirham des Émirats",
    kwd: "Dinar Koweïtien",
    qar: "Riyal Qatari",
    jod: "Dinar Jordanien",
    mad: "Dirham Marocain",
    dzd: "Dinar Algérien",
    tnd: "Dinar Tunisien",
    iqd: "Dinar Irakien",
    try: "Livre Turque",
    eur: "Euro",
    gbp: "Livre Sterling",
    idr: "Roupie Indonésienne",
  },
};

const SYMBOLS: Record<string, string> = {
  egp: "EGP",
  sar: "SAR",
  aed: "AED",
  kwd: "KWD",
  qar: "QAR",
  jod: "JOD",
  mad: "MAD",
  dzd: "DZD",
  tnd: "TND",
  iqd: "IQD",
  try: "TRY",
  eur: "EUR",
  gbp: "GBP",
  idr: "IDR",
};

interface Strings {
  dir: "ltr";
  base: string;
  categoryName: string;
  toolName: string;
  headerTitle: string;
  headerDesc: string;
  tabs: { gold: string; currency: string; history: string };
  loadingGold: string;
  loadingFx: string;
  loadingHistory: string;
  cardGram21: string;
  cardOunce: string;
  cardCoin: string;
  karatHeading: string;
  thKarat: string;
  thPurity: string;
  thUsd: string;
  thSar: string;
  thEgp: string;
  lastUpdated: string;
  errGold: string;
  fxNoteA: string;
  fxNoteB: string;
  thCurrency: string;
  thCode: string;
  thPerUsd: string;
  fxFooter: string;
  fxFooterLink: string;
  fxFooterTail: string;
  errFx: string;
  statHighest: string;
  statLowest: string;
  statDays: string;
  historyNote: string;
  historyRange: string;
  emptyHistory: string;
  shareTitle: string;
  shareUrl: string;
  faqs: { question: string; answer: string }[];
  howToName: string;
  howToDesc: string;
  howToSteps: { name: string; text: string }[];
  howToTime: string;
  breadcrumb: { home: string; category: string; tool: string };
  seo: string[];
  related: { title: string; href: string; icon: string; desc: string }[];
}

const BASE = "https://adwatak.cloud";

const STRINGS: Record<GoldCurrencyLocale, Strings> = {
  tr: {
    dir: "ltr",
    base: "https://adwatak.cloud/tr",
    categoryName: "Finansal Hesaplamalar",
    toolName: "Altın ve Döviz Fiyatları",
    headerTitle: "📈 Altın ve Döviz Fiyatları Bugün",
    headerDesc:
      "USD, SAR ve EGP cinsinden canlı altın fiyatları ile Arap ve dünya döviz kurları tablosu — otomatik güncellenir.",
    tabs: {
      gold: "🥇 Altın Fiyatları",
      currency: "💱 Döviz Kurları",
      history: "📊 Fiyat Geçmişi",
    },
    loadingGold: "Fiyatlar yükleniyor...",
    loadingFx: "Döviz kurları yükleniyor...",
    loadingHistory: "Fiyat geçmişi yükleniyor...",
    cardGram21: "21 ayar gram (EGP)",
    cardOunce: "Ons (USD)",
    cardCoin: "21 ayar altın lira (EGP)",
    karatHeading: "💎 Ayarına göre gram fiyatı",
    thKarat: "Ayar",
    thPurity: "Saflık",
    thUsd: "USD",
    thSar: "SAR",
    thEgp: "EGP",
    lastUpdated: "Son güncelleme",
    errGold: "⚠️ Fiyatlar yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.",
    fxNoteA: "Her rakam, o para biriminden kaç birimin",
    fxNoteB: "1 ABD Dolarına",
    thCurrency: "Para birimi",
    thCode: "Kod",
    thPerUsd: "1 USD karşılığı",
    fxFooter: "Her iki dakikada bir otomatik güncellenir · Belirli bir tutar mı çevireceksiniz?",
    fxFooterLink: "döviz çeviriciyi",
    fxFooterTail: "kullanarak her iki para birimi arasında çevirebilirsiniz.",
    errFx: "⚠️ Döviz kurları yüklenemedi. Sayfayı yenilemeyi deneyin.",
    statHighest: "En yüksek",
    statLowest: "En düşük",
    statDays: "Gün",
    historyNote:
      "24 ayar altının gram başına Suudi Riyali cinsinden hareketi — son 30 gün · Aralık:",
    historyRange: "SAR",
    emptyHistory: "Şu anda fiyat geçmişi bulunmuyor.",
    shareTitle: "Altın ve Döviz Fiyatları Bugün",
    shareUrl: "https://adwatak.cloud/tr/tools/gold-and-currency-prices",
    faqs: [
      {
        question: "Bugünkü altın fiyatı nasıl hesaplanıyor?",
        answer:
          "Küresel ons fiyatı doğrudan bir API üzerinden Londra kıymetli maden piyasasından (LBMA) canlı olarak alınır, ardından 31.1035'e bölünüp ayar ÷ 24 ile çarpılarak gram fiyatına çevrilir. Suudi Riyali sabit 3.75 kuru, Mısır Lirası ise canlı döviz kuru üzerinden hesaplanır.",
      },
      {
        question: "Tablodaki döviz kurları nereden geliyor?",
        answer:
          "Kurlar merkez bankası ve piyasa verilerini birleştiren açık currency-api veritabanından günlük olarak alınır. Rakamlar, 1 ABD Dolarına kaç birim o para biriminin denk geldiğini gösterir.",
      },
      {
        question: "Fiyat neden sürekli değişiyor?",
        answer:
          "Altın küresel işlem saatlerinde her saniye hareket eder ve döviz kurları gün boyu değişir. Bu sayfa her iki dakikada bir otomatik yenilenir; istediğiniz an elle de yenileyebilirsiniz.",
      },
      {
        question: "Alış-satış farkı önemli mi?",
        answer:
          "Evet, buna işçilik ve makas denir. İkinci el altın satarken kuyumcu genelde ilan edilen fiyatın %2-3 altını öder; yeni takı alırken işçilik eklenir. Gram fiyatını ağırlığınızla çarparak bir parçanın değerini tahmin edebilir, satışta makası düşebilirsiniz.",
      },
      {
        question: "Bu fiyatlar alım satım için yeterince doğru mu?",
        answer:
          "Rakamlar tahmin, karşılaştırma ve günlük takip için güvenilirdir ancak yatırım tavsiyesi değildir. Nihai fiyat kuyumcuya, konuma ve piyasa koşullarına göre değişir; büyük bir işlem öncesi güvenilir bir kaynaktan teyit edin.",
      },
    ],
    howToName: "Altın ve döviz fiyatları nasıl takip edilir",
    howToDesc: "Tarayıcınızda doğrudan çalışan, kayıt gerektirmeyen ücretsiz bir araç.",
    howToSteps: [
      { name: "Canlı altın fiyatına bakın", text: "24, 22, 21 ve 18 ayar için gram fiyatını USD, SAR ve EGP cinsinden görün" },
      { name: "Döviz tablosunu inceleyin", text: "Döviz sekmesine geçerek Mısır Lirası, Suudi Riyali, Dirham ve diğerlerini ABD Doları karşısında karşılaştırın" },
      { name: "Trendi takip edin", text: "Fiyat geçmişi sekmesini açarak gram fiyatının son bir ayda nasıl hareket ettiğini görün" },
    ],
    howToTime: "bir dakikadan kısa",
    breadcrumb: { home: "Ana Sayfa", category: "Finansal Hesaplamalar", tool: "Altın ve Döviz Fiyatları" },
    seo: [
      "Altın ve döviz fiyatlarını takip etmek, altın çarşısında ticaret yapan, külçe altına yatırım yapan, seyahat öncesi kuru öğrenmesi gereken ya da dolar cinsinden havale alıp bunun yerel karşılığını merak eden herkes için günün en sık tekrarlanan işlerinden biridir. Bu sayfa ikisini tek yerde otomatik güncellemeyle sunar; birkaç site arasında gezinip eski rakamlar okumak zorunda kalmazsınız.",
      "Altın bölümü, işlem gören tüm ayarların — 24, 22, 21 ve 18 — gram fiyatını aynı tabloda üç para birimiyle gösterir: ABD Doları (küresel fiyat), Suudi Riyali (3.75 sabit kuru) ve Mısır Lirası (canlı kur). Ayrıca ons fiyatını ve yerel piyasanın gerçekte kullandığı 21 ayar altın liranın fiyatını da bulursunuz.",
      "Döviz bölümü, Mısır Lirası, Suudi Riyali, BAE Dirhamı, Kuveyt Dinarı, Katar Riyali, Ürdün Dinarı, Fas Dirhemi ile Cezayir, Tunus ve Irak Dinarlarının yanı sıra Türk Lirası, Euro, İngiliz Sterlini ve Endonezya Rupiasının ABD Doları karşısındaki kurlarını gösterir.",
      "Geçmiş bölümü, gram fiyatının son otuz gündeki hareketini en yüksek ve en düşük değerleriyle birlikte gösterir; böylece alım için iyi bir zaman mı yoksa beklemek mi daha doğru olur karar verebilirsiniz. Kuyumcunun alış ve satış fiyatı arasındaki farkın ikinci el altında yaklaşık %2-3, yeni takıda daha fazla olduğunu unutmayın.",
      "Sayfa rakamlarını her iki dakikada bir otomatik yeniler. Bu sayılar tahmin ve günlük karşılaştırma içindir, yatırım tavsiyesi değildir; nihai fiyatı kuyumcu belirler. Belirli bir parçanın ağırlık ve işçilikle değerini, ayrıca üzerine düşen zekâtı hesaplamak için altın hesaplama aracını kullanın.",
    ],
    related: [
      { title: "Altın Hesaplama", href: "/tr/tools/gold-calculator", icon: "🥇", desc: "Altın değeri, işçilik ve zekât" },
      { title: "Döviz Çevirici", href: "/tr/tools/currency-converter", icon: "💱", desc: "Her iki para birimi arasında çevir" },
      { title: "Kredi Hesaplama", href: "/tr/tools/loan-calculator", icon: "🏦", desc: "Taksitler ve faiz" },
      { title: "Zekat Hesaplama", href: "/tr/tools/zakat-calculator", icon: "🕌", desc: "Mal ve altın zekâtı" },
      { title: "Yaş Hesaplama", href: "/tr/tools/age-calculator", icon: "🎂", desc: "Yaşınız ayrıntılı olarak" },
      { title: "Hicri Takvim Çevirici", href: "/tr/tools/hijri-converter", icon: "🌙", desc: "Hicri ve miladi tarihler" },
    ],
  },
  id: {
    dir: "ltr",
    base: "https://adwatak.cloud/id",
    categoryName: "Kalkulator Keuangan",
    toolName: "Harga Emas & Mata Uang Hari Ini",
    headerTitle: "📈 Harga Emas & Mata Uang Hari Ini",
    headerDesc:
      "Harga emas langsung dalam USD, SAR dan EGP serta tabel nilai tukar mata uang Arab dan dunia — diperbarui otomatis.",
    tabs: {
      gold: "🥇 Harga Emas",
      currency: "💱 Nilai Tukar",
      history: "📊 Riwayat Harga",
    },
    loadingGold: "Memuat harga...",
    loadingFx: "Memuat nilai tukar...",
    loadingHistory: "Memuat riwayat harga...",
    cardGram21: "21K per gram (EGP)",
    cardOunce: "Oun (USD)",
    cardCoin: "Emas koin 21K (EGP)",
    karatHeading: "💎 Harga per gram menurut kadar",
    thKarat: "Kadar",
    thPurity: "Kemurnian",
    thUsd: "USD",
    thSar: "SAR",
    thEgp: "EGP",
    lastUpdated: "Terakhir diperbarui",
    errGold: "⚠️ Gagal memuat harga. Periksa koneksi Anda dan muat ulang halaman.",
    fxNoteA: "Setiap angka adalah berapa satuan mata uang tersebut yang setara dengan",
    fxNoteB: "1 Dolar AS",
    thCurrency: "Mata uang",
    thCode: "Kode",
    thPerUsd: "Per 1 USD",
    fxFooter: "Diperbarui otomatis setiap dua menit · Ingin mengonversi jumlah tertentu? Gunakan",
    fxFooterLink: "konverter mata uang",
    fxFooterTail: "untuk mengonversi antara dua mata uang apa pun.",
    errFx: "⚠️ Gagal memuat nilai tukar. Coba muat ulang halaman.",
    statHighest: "Tertinggi",
    statLowest: "Terendah",
    statDays: "Hari",
    historyNote:
      "Pergerakan emas 24K per gram dalam Riyal Saudi — 30 hari terakhir · Rentang:",
    historyRange: "SAR",
    emptyHistory: "Riwayat harga belum tersedia saat ini.",
    shareTitle: "Harga Emas & Mata Uang Hari Ini",
    shareUrl: "https://adwatak.cloud/id/tools/gold-and-currency-prices",
    faqs: [
      {
        question: "Bagaimana harga emas hari ini dihitung?",
        answer:
          "Harga ons global diambil langsung dari pasar logam mulia London (LBMA) melalui API, lalu dikonversi ke harga per gram dengan membaginya 31,1035 dan mengalikannya kadar ÷ 24. Konversi ke Riyal Saudi memakai patokan tetap 3,75, sedangkan Pound Mesir memakai nilai tukar langsung.",
      },
      {
        question: "Dari mana nilai tukar dalam tabel berasal?",
        answer:
          "Nilai tukar diambil dari basis data terbuka currency-api yang menggabungkan data bank sentral dan pasar, diperbarui setiap hari. Angkanya berarti berapa satuan mata uang tersebut yang setara dengan 1 Dolar AS.",
      },
      {
        question: "Mengapa harganya terus berubah?",
        answer:
          "Emas bergerak setiap detik selama jam perdagangan global, dan nilai tukar berubah sepanjang hari. Halaman ini menyegarkan diri otomatis setiap dua menit, dan Anda bisa menyegarkan manual kapan saja.",
      },
      {
        question: "Apakah selisih beli dan jual itu penting?",
        answer:
          "Ya, inilah yang disebut spread beserta biaya pembuatan. Saat menjual emas bekas, toko biasanya membayar 2-3% di bawah harga yang tercantum, dan membeli perhiasan baru menambah biaya pembuatan. Kalikan harga gram dengan berat Anda untuk memperkirakan nilai sebuah perhiasan, lalu kurangi spread saat menjual.",
      },
      {
        question: "Apakah harga ini cukup akurat untuk bertransaksi?",
        answer:
          "Angka ini andal untuk memperkirakan, membandingkan dan memantau harian, tetapi bukan nasihat keuangan. Harga akhir di toko berbeda menurut toko, lokasi dan kondisi pasar — verifikasi dengan sumber tepercaya sebelum transaksi besar.",
      },
    ],
    howToName: "Cara memantau harga emas dan mata uang",
    howToDesc: "Alat gratis yang berjalan langsung di peramban Anda tanpa pendaftaran.",
    howToSteps: [
      { name: "Lihat harga emas langsung", text: "Lihat harga per gram untuk 24, 22, 21 dan 18 karat dalam USD, SAR dan EGP" },
      { name: "Tinjau tabel mata uang", text: "Beralih ke tab mata uang untuk membandingkan Pound Mesir, Riyal Saudi, Dirham dan lainnya terhadap Dolar AS" },
      { name: "Ikuti trennya", text: "Buka tab riwayat harga untuk melihat pergerakan harga per gram selama sebulan terakhir" },
    ],
    howToTime: "kurang dari satu menit",
    breadcrumb: { home: "Beranda", category: "Kalkulator Keuangan", tool: "Harga Emas & Mata Uang Hari Ini" },
    seo: [
      "Memantau harga emas dan mata uang adalah salah satu tugas harian yang paling sering diulang di dunia Arab — baik Anda berdagang di pasar emas, berinvestasi emas batangan, bepergian dan perlu tahu kurs sebelum menukar uang, atau menerima kiriman dolar dan ingin tahu nilainya secara lokal. Halaman ini menggabungkan keduanya di satu tempat dengan pembaruan otomatis, tanpa harus berpindah antar beberapa situs dan membaca angka yang sudah basi.",
      "Bagian emas menampilkan harga per gram untuk setiap kadar yang diperdagangkan — 24, 22, 21 dan 18 — dalam tiga mata uang pada tabel yang sama: Dolar AS (harga global), Riyal Saudi (patokan 3,75) dan Pound Mesir (nilai tukar langsung). Anda juga mendapatkan harga ons dan harga emas koin 21 karat yang memang dipakai pasar lokal.",
      "Bagian mata uang menampilkan nilai tukar terhadap Dolar AS untuk mata uang kawasan: Pound Mesir, Riyal Saudi, Dirham UEA, Dinar Kuwait, Riyal Qatar, Dinar Yordania, Dirham Maroko, Dinar Aljazair, Tunisia dan Irak, plus Lira Turki, Euro, Pound Sterling dan Rupiah Indonesia.",
      "Bagian riwayat menampilkan pergerakan harga per gram selama tiga puluh hari terakhir beserta titik tertinggi dan terendahnya, sehingga Anda bisa menilai apakah ini waktu yang baik untuk membeli atau lebih baik menunggu. Perhatikan bahwa selisih harga beli dan jual pedagang sekitar 2 sampai 3 persen pada emas bekas, dan lebih tinggi pada perhiasan baru.",
      "Halaman ini memperbarui angkanya otomatis setiap dua menit. Angka tersebut untuk memperkirakan dan membandingkan harian dan bukan nasihat keuangan; harga akhir ditentukan oleh pedagang. Untuk menilai perhiasan tertentu berdasarkan berat dan biaya pembuatan, serta menghitung zakatnya, gunakan kalkulator emas.",
    ],
    related: [
      { title: "Kalkulator Emas", href: "/id/tools/gold-calculator", icon: "🥇", desc: "Nilai emas, biaya pembuatan dan zakat" },
      { title: "Konverter Mata Uang", href: "/id/tools/currency-converter", icon: "💱", desc: "Konversi antara dua mata uang" },
      { title: "Kalkulator Pinjaman", href: "/id/tools/loan-calculator", icon: "🏦", desc: "Cicilan dan bunga" },
      { title: "Kalkulator Zakat", href: "/id/tools/zakat-calculator", icon: "🕌", desc: "Zakat harta dan emas" },
      { title: "Kalkulator Usia", href: "/id/tools/age-calculator", icon: "🎂", desc: "Usia Anda secara rinci" },
      { title: "Konverter Hijriah", href: "/id/tools/hijri-converter", icon: "🌙", desc: "Tanggal Hijriah dan Masehi" },
    ],
  },
  fr: {
    dir: "ltr",
    base: "https://adwatak.cloud/fr",
    categoryName: "Calculateurs Financiers",
    toolName: "Prix de l'Or et des Devises",
    headerTitle: "📈 Prix de l'Or et des Devises Aujourd'hui",
    headerDesc:
      "Prix de l'or en direct en USD, SAR et EGP, avec un tableau des taux de change arabes et mondiaux — actualisé automatiquement.",
    tabs: {
      gold: "🥇 Prix de l'Or",
      currency: "💱 Taux de Change",
      history: "📊 Historique des Prix",
    },
    loadingGold: "Chargement des prix...",
    loadingFx: "Chargement des taux de change...",
    loadingHistory: "Chargement de l'historique...",
    cardGram21: "21 carats le gramme (EGP)",
    cardOunce: "Once (USD)",
    cardCoin: "Napoléon 21 carats (EGP)",
    karatHeading: "💎 Prix au gramme par carat",
    thKarat: "Carat",
    thPurity: "Pureté",
    thUsd: "USD",
    thSar: "SAR",
    thEgp: "EGP",
    lastUpdated: "Dernière mise à jour",
    errGold: "⚠️ Impossible de charger les prix. Vérifiez votre connexion et rechargez la page.",
    fxNoteA: "Chaque chiffre indique combien d'unités de cette devise équivalent à",
    fxNoteB: "1 dollar américain",
    thCurrency: "Devise",
    thCode: "Code",
    thPerUsd: "Pour 1 USD",
    fxFooter: "Actualisé automatiquement toutes les deux minutes · Besoin d'un montant précis ? Utilisez le",
    fxFooterLink: "convertisseur de devises",
    fxFooterTail: "pour convertir entre deux devises.",
    errFx: "⚠️ Impossible de charger les taux de change. Essayez de recharger la page.",
    statHighest: "Plus haut",
    statLowest: "Plus bas",
    statDays: "Jours",
    historyNote:
      "Évolution de l'or 24 carats au gramme en riyal saoudien — 30 derniers jours · Amplitude :",
    historyRange: "SAR",
    emptyHistory: "Aucun historique de prix disponible pour le moment.",
    shareTitle: "Prix de l'Or et des Devises Aujourd'hui",
    shareUrl: "https://adwatak.cloud/fr/tools/gold-and-currency-prices",
    faqs: [
      {
        question: "Comment le prix de l'or du jour est-il calculé ?",
        answer:
          "Le prix mondial de l'once provient en direct du marché londonien des métaux précieux (LBMA) via une API, puis il est converti en prix au gramme en divisant par 31,1035 et en multipliant par carat ÷ 24. La conversion en riyal saoudien utilise la parité fixe de 3,75, tandis que la livre égyptienne suit le taux de change en direct.",
      },
      {
        question: "D'où viennent les taux de change du tableau ?",
        answer:
          "Les taux proviennent de la base ouverte currency-api, qui agrège les données des banques centrales et du marché et se met à jour quotidiennement. Les chiffres indiquent combien d'unités de cette devise équivalent à 1 dollar américain.",
      },
      {
        question: "Pourquoi le prix change-t-il sans arrêt ?",
        answer:
          "L'or bouge chaque seconde pendant les heures de cotation mondiale, et les taux de change varient toute la journée. Cette page s'actualise automatiquement toutes les deux minutes, et vous pouvez la rafraîchir manuellement à tout moment.",
      },
      {
        question: "L'écart achat-vente est-il important ?",
        answer:
          "Oui, c'est ce qu'on appelle l'écart et les frais de fabrication. À la revente d'or d'occasion, un professionnel paie généralement 2 à 3 % sous le prix affiché, et l'achat de bijoux neufs ajoute des frais de fabrication. Multipliez le prix au gramme par votre poids pour estimer la valeur d'une pièce, puis retirez l'écart à la vente.",
      },
      {
        question: "Ces prix sont-ils assez fiables pour trader ?",
        answer:
          "Les chiffres sont fiables pour estimer, comparer et suivre au quotidien, mais ils ne constituent pas un conseil financier. Le prix final chez un professionnel varie selon la boutique, la région et le marché — vérifiez auprès d'une source fiable avant toute transaction importante.",
      },
    ],
    howToName: "Comment suivre les prix de l'or et des devises",
    howToDesc: "Un outil gratuit qui fonctionne directement dans votre navigateur, sans inscription.",
    howToSteps: [
      { name: "Consultez le prix de l'or en direct", text: "Voyez le prix au gramme pour 24, 22, 21 et 18 carats en USD, SAR et EGP" },
      { name: "Parcourez le tableau des devises", text: "Passez à l'onglet devises pour comparer la livre égyptienne, le riyal saoudien, le dirham et d'autres face au dollar américain" },
      { name: "Suivez la tendance", text: "Ouvrez l'onglet historique pour voir l'évolution du prix au gramme sur le dernier mois" },
    ],
    howToTime: "moins d'une minute",
    breadcrumb: { home: "Accueil", category: "Calculateurs Financiers", tool: "Prix de l'Or et des Devises" },
    seo: [
      "Suivre les prix de l'or et des devises est l'une des tâches quotidiennes les plus répétées dans le monde arabe — que vous soyez négociant au souk de l'or, investisseur en lingots, voyageur qui a besoin du taux avant de changer de l'argent, ou salarié recevant un virement en dollars et voulant connaître sa valeur sur place. Cette page réunit les deux au même endroit avec une actualisation automatique, au lieu de naviguer entre plusieurs sites et de lire des chiffres périmés.",
      "La section or affiche le prix au gramme pour chaque carat coté — 24, 22, 21 et 18 — en trois devises dans le même tableau : le dollar américain (le prix mondial), le riyal saoudien (parité fixe de 3,75) et la livre égyptienne (au taux en direct). Vous obtenez aussi le prix de l'once et celui du napoléon 21 carats, qui est la référence du marché local.",
      "La section devises affiche les taux de change face au dollar américain pour les monnaies de la région : livre égyptienne, riyal saoudien, dirham des Émirats, dinar koweïtien, riyal qatari, dinar jordanien, dirham marocain, dinars algérien, tunisien et irakien, ainsi que la livre turque, l'euro, la livre sterling et la roupie indonésienne.",
      "La section historique montre l'évolution du prix au gramme sur les trente derniers jours avec son plus haut et son plus bas, pour juger s'il s'agit d'un bon moment pour acheter ou s'il vaut mieux attendre. Notez que l'écart entre le prix d'achat et de vente du professionnel atteint environ 2 à 3 % sur l'or d'occasion, et davantage sur les bijoux neufs.",
      "La page actualise ses chiffres automatiquement toutes les deux minutes. Ces nombres servent à estimer et à comparer au quotidien et ne constituent pas un conseil financier ; le prix final est fixé par le professionnel. Pour évaluer une pièce précise selon son poids et les frais de fabrication, et calculer la zakat due dessus, utilisez le calculateur d'or.",
    ],
    related: [
      { title: "Calculateur d'Or", href: "/fr/tools/gold-calculator", icon: "🥇", desc: "Valeur de l'or, fabrication et zakat" },
      { title: "Convertisseur de Devises", href: "/fr/tools/currency-converter", icon: "💱", desc: "Convertir entre deux devises" },
      { title: "Calculateur de Prêt", href: "/fr/tools/loan-calculator", icon: "🏦", desc: "Mensualités et intérêts" },
      { title: "Calculateur de Zakat", href: "/fr/tools/zakat-calculator", icon: "🕌", desc: "Zakat sur le patrimoine et l'or" },
      { title: "Calculateur d'Âge", href: "/fr/tools/age-calculator", icon: "🎂", desc: "Votre âge en détail" },
      { title: "Convertisseur Hégirien", href: "/fr/tools/hijri-converter", icon: "🌙", desc: "Dates hégiriennes et grégoriennes" },
    ],
  },
};

export default function GoldCurrencyPricesCore({ lang }: { lang: GoldCurrencyLocale }) {
  const t = STRINGS[lang];
  const meta = CURRENCY_META[lang];

  const [gold, setGold] = useState<GoldData | null>(null);
  const [fx, setFx] = useState<FxData | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [hLoading, setHLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("gold");
  const [lastUpdated, setLastUpdated] = useState<string>("");

  async function fetchGold() {
    try {
      const r = await fetch("/api/gold-price", { cache: "no-store" });
      if (r.ok) setGold(await r.json());
    } catch {
      /* keep last known */
    }
  }

  async function fetchFx() {
    try {
      const r = await fetch("/api/exchange-rates", { cache: "no-store" });
      if (r.ok) setFx(await r.json());
    } catch {
      /* ignore */
    }
  }

  async function fetchHistory() {
    setHLoading(true);
    try {
      const r = await fetch("/api/gold-price/history", { cache: "no-store" });
      if (r.ok) setHistory(await r.json());
    } catch {
      /* ignore */
    } finally {
      setHLoading(false);
    }
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      await Promise.all([fetchGold(), fetchFx()]);
      if (alive) {
        setLoading(false);
        setLastUpdated(new Date().toISOString());
      }
    })();
    const timer = setInterval(() => {
      fetchGold();
      fetchFx();
      setLastUpdated(new Date().toISOString());
    }, 120000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (activeTab === "history" && history.length === 0) fetchHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const gram21 = gold ? gold.pricePerGram24k.egp * (21 / 24) : 0;
  const ounceEgp = gold ? gold.priceUsdPerOz * gold.fx.usdToEgp : 0;
  const coin21 = gram21 * 8;

  const bestRate = history.length ? Math.max(...history.map((h) => h.price)) : 0;
  const worstRate = history.length ? Math.min(...history.map((h) => h.price)) : 0;

  void ounceEgp;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <StructuredData data={faqSchema(t.faqs)} />

      <StructuredData
        data={howToSchema(t.howToName, t.howToDesc, t.howToSteps, t.howToTime, lang)}
      />

      <StructuredData
        data={breadcrumbSchema([
          { name: t.breadcrumb.home, url: t.base },
          { name: t.breadcrumb.category, url: `${t.base}/category/calculators` },
          { name: t.breadcrumb.tool, url: t.shareUrl },
        ])}
      />

      <Breadcrumb
        category={t.categoryName}
        categorySlug="calculators"
        toolName={t.toolName}
        lang={lang}
      />

      <header className="mb-6">
        <h1 className="text-2xl font-extrabold mb-1">{t.headerTitle}</h1>
        <p className="text-sm text-[#8B7355]">{t.headerDesc}</p>
      </header>

      <div className="flex gap-2 mb-6 border-b border-[#E8DCC7] pb-2 overflow-x-auto">
        {[
          { id: "gold" as TabType, label: t.tabs.gold },
          { id: "currency" as TabType, label: t.tabs.currency },
          { id: "history" as TabType, label: t.tabs.history },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-[#C8954A] text-white"
                : "bg-gray-100 text-[#8B7355] hover:bg-[#E8DCC7]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "gold" && (
        <div>
          {loading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">{t.loadingGold}</div>
          ) : gold ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-4 text-center">
                  <div className="text-xs text-[#8B7355] mb-1">{t.cardGram21}</div>
                  <div className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">
                    {fmt(gram21, 0)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-4 text-center">
                  <div className="text-xs text-[#8B7355] mb-1">{t.cardOunce}</div>
                  <div className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">
                    ${fmt(gold.priceUsdPerOz, 2)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#A5D6A7] bg-[#E8F5E9] p-4 text-center">
                  <div className="text-xs text-[#1B5E20] mb-1">{t.cardCoin}</div>
                  <div className="text-xl font-extrabold text-[#1B5E20]" dir="ltr">
                    {fmt(coin21, 0)}
                  </div>
                </div>
              </div>

              <h2 className="text-base sm:text-lg font-bold mb-3">{t.karatHeading}</h2>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#D4C5A9]">
                      <th className="text-left py-2 font-semibold">{t.thKarat}</th>
                      <th className="text-left py-2 font-semibold">{t.thPurity}</th>
                      <th className="text-right py-2 font-semibold">{t.thUsd}</th>
                      <th className="text-right py-2 font-semibold">{t.thSar}</th>
                      <th className="text-right py-2 font-semibold">{t.thEgp}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gold.karatPrices.map((k) => (
                      <tr key={k.karat} className="border-b border-[#E8DCC7]">
                        <td className="py-2 font-bold">{k.karat}K</td>
                        <td className="py-2 text-[#8B7355]">
                          {k.karat === 24
                            ? "99.9%"
                            : k.karat === 22
                              ? "91.7%"
                              : k.karat === 21
                                ? "87.5%"
                                : "75%"}
                        </td>
                        <td className="py-2 text-right font-mono" dir="ltr">
                          ${fmt(k.usd)}
                        </td>
                        <td className="py-2 text-right font-mono" dir="ltr">
                          {fmt(k.sar)}
                        </td>
                        <td className="py-2 text-right font-mono" dir="ltr">
                          {fmt(k.egp, 0)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#A09080] mb-6">
                {t.lastUpdated}:{" "}
                {lastUpdated ? new Date(lastUpdated).toLocaleTimeString("en-GB") : "—"} · FX: 1 USD ={" "}
                <span dir="ltr">{fmt(gold.fx.usdToSar)}</span> SAR /{" "}
                <span dir="ltr">{fmt(gold.fx.bankUsdToEgp ?? gold.fx.usdToEgp)}</span>{" "}
                EGP bank /{" "}
                <span dir="ltr">{fmt(gold.fx.usdToEgp)}</span> EGP gold market
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-red-400 text-sm">{t.errGold}</div>
          )}
        </div>
      )}

      {activeTab === "currency" && (
        <div>
          {loading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">{t.loadingFx}</div>
          ) : fx ? (
            <>
              <p className="text-xs text-[#8B7355] mb-3">
                {t.fxNoteA} <strong>{t.fxNoteB}</strong> ·{" "}
                <span dir="ltr">{fx.date}</span>
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#D4C5A9]">
                      <th className="text-left py-2 font-semibold">{t.thCurrency}</th>
                      <th className="text-left py-2 font-semibold">{t.thCode}</th>
                      <th className="text-right py-2 font-semibold">{t.thPerUsd}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fx.rates.map((r) => (
                      <tr key={r.code} className="border-b border-[#E8DCC7]">
                        <td className="py-2 font-bold">
                          {meta[r.code] || r.code.toUpperCase()}
                        </td>
                        <td className="py-2 text-[#8B7355]">
                          {SYMBOLS[r.code] || "—"}
                        </td>
                        <td className="py-2 text-right font-mono" dir="ltr">
                          {fmt(r.rate, r.rate > 100 ? 2 : 4)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#A09080] mt-4">
                {t.fxFooter}{" "}
                <a
                  href={`${t.base}/tools/currency-converter`}
                  className="text-[#C8954A] font-semibold"
                >
                  {t.fxFooterLink}
                </a>{" "}
                {t.fxFooterTail}
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-red-400 text-sm">{t.errFx}</div>
          )}
        </div>
      )}

      {activeTab === "history" && (
        <div>
          {hLoading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">{t.loadingHistory}</div>
          ) : history.length ? (
            <>
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#8B7355] mb-1">{t.statHighest}</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">
                    {fmt(bestRate, 0)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#8B7355] mb-1">{t.statLowest}</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">
                    {fmt(worstRate, 0)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#8B7355] mb-1">{t.statDays}</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">
                    {history.length}
                  </div>
                </div>
              </div>

              <div className="flex items-end gap-[2px] h-40 mb-4 border-b border-[#E8DCC7] pb-1">
                {history.slice(-30).map((h, i) => {
                  const span = bestRate - worstRate || 1;
                  const pct = ((h.price - worstRate) / span) * 80 + 20;
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-[#C8954A] rounded-t-sm min-w-[3px]"
                      style={{ height: `${pct}%` }}
                      title={`${h.date}: ${fmt(h.price, 1)}`}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-[#A09080]">
                {t.historyNote} <span dir="ltr">{fmt(bestRate - worstRate, 1)}</span>{" "}
                {t.historyRange}
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-[#A09080] text-sm">{t.emptyHistory}</div>
          )}
        </div>
      )}

      <ShareButtons url={t.shareUrl} title={t.shareTitle} lang={lang} />

      <FAQSection faqs={t.faqs} lang={lang} />

      <SEOContent lang={lang} content={t.seo} />

      <RelatedTools tools={t.related} lang={lang} />
    </div>
  );
}

export { BASE };
