import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/daily",
      languages: {
        "ar": "https://adwatak.cloud/category/daily",
        "en": "https://adwatak.cloud/en/category/daily",
        "tr": "https://adwatak.cloud/tr/category/daily",
        "id": "https://adwatak.cloud/id/category/daily",
        "fr": "https://adwatak.cloud/fr/category/daily",
        "x-default": "https://adwatak.cloud/category/daily"
      },
    },

  title: "PDF, Gambar dan Alat Harian",
  description: "Kalkulator BMI, stopwatch dan timer, suara pengusir nyamuk, penghapus senyap video, penghitung karakter media sosial, dan kalkulator kalori.",
};

const tools = [
  { title: "Kalkulator BMI", icon: "⚖️", href: "/id/tools/bmi-calculator", desc: "Indeks Massa Tubuh" },
  { title: "Kalkulator Kalori", icon: "🔥", href: "/id/tools/calorie-calculator", desc: "Kebutuhan kalori harian" },
  { title: "Pengusir Nyamuk Suara", icon: "🦟", href: "/id/tools/mosquito-repellent", desc: "Frekuensi 15.000 Hz" },
  { title: "Penghapus Keheningan", icon: "🔇", href: "/id/tools/silence-remover", desc: "Hapus atau perpendek keheningan dari podcast" },
  { title: "Penghapus Keheningan Video", icon: "🎬", href: "/id/tools/video-silence-remover", desc: "Hapus bagian hening dari video — MP4 berkualitas tinggi" },
  { title: "Stopwatch", icon: "⏱️", href: "/id/tools/stopwatch", desc: "Stopwatch dengan penghitung putaran" },
  { title: "Kalkulator Usia", icon: "🎂", href: "/id/tools/age-calculator", desc: "Hitung usia dan zodiak" },
  { title: "Kalkulator Ovulasi", icon: "💡", href: "/id/tools/ovulation-calculator", desc: "Lacak masa subur dan hari ovulasi" },
  { title: "Kalkulator Kehamilan", icon: "🤰", href: "/id/tools/pregnancy-calculator", desc: "Hitung tanggal lahir dan minggu" },
  { title: "Penghapus Latar Belakang", icon: "🖼️", href: "/id/tools/background-remover", desc: "Hapus latar belakang dengan AI" },
  { title: "Gambar ke Teks (OCR)", icon: "👁️", href: "/id/tools/image-to-text", desc: "Ekstrak teks dari gambar" },
  { title: "Pengubah Ukuran Gambar", icon: "📐", href: "/id/tools/image-resizer", desc: "Ubah dimensi gambar" },
  { title: "Kompresor Gambar", icon: "📦", href: "/id/tools/image-compressor", desc: "Kurangi ukuran file gambar" },
  { title: "Gambar ke PDF", icon: "🖼️", href: "/id/tools/image-to-pdf", desc: "Konversi gambar ke PDF" },
  { title: "Pengunduh Thumbnail YouTube", icon: "▶️", href: "/id/tools/youtube-thumbnail-downloader", desc: "Unduh thumbnail YouTube" },
  { title: "Penggabung PDF", icon: "📎", href: "/id/tools/pdf-merger", desc: "Gabungkan file PDF" },
  { title: "Pemisah PDF", icon: "✂️", href: "/id/tools/pdf-splitter", desc: "Pisah halaman PDF" },
  { title: "Kompresor PDF", icon: "📦", href: "/id/tools/pdf-compressor", desc: "Kurangi ukuran file PDF" },
  { title: "PDF ke Word", icon: "📄", href: "/id/tools/pdf-to-word", desc: "Konversi PDF ke Word" },
  { title: "Konverter Word ke PDF", icon: "📄", href: "/id/tools/word-to-pdf", desc: "Konversi .docx ke PDF gratis" },
  { title: "Konverter PDF ke JPG/PNG", icon: "🖼️", href: "/id/tools/pdf-to-jpg", desc: "Konversi halaman PDF ke gambar" },
  { title: "Analisis Kalori Makanan", icon: "🧰", href: "/id/tools/food-calorie-analyzer", desc: "Alat analisis kalori makanan berbasis AI gratis — foto makanan apa pun dan dapatkan detail kalori, protein, karbohidrat, dan lemak secara instan" },
  { title: "Pertandingan Hari Ini", icon: "⚽", href: "/id/tools/today-matches", desc: "Jadwal hari ini dan skor langsung" },
];

export default function DailyCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Alat Lainnya", "item": "https://adwatak.cloud/id/category/daily" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alat Lainnya",
    numberOfItems: 22,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Kalkulator BMI",
              "url": "https://adwatak.cloud/id/tools/bmi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Kalkulator Kalori",
              "url": "https://adwatak.cloud/id/tools/calorie-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Pengusir Nyamuk Suara",
              "url": "https://adwatak.cloud/id/tools/mosquito-repellent"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Penghapus Keheningan",
              "url": "https://adwatak.cloud/id/tools/silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Penghapus Keheningan Video",
              "url": "https://adwatak.cloud/id/tools/video-silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Stopwatch",
              "url": "https://adwatak.cloud/id/tools/stopwatch"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Kalkulator Usia",
              "url": "https://adwatak.cloud/id/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Kalkulator Ovulasi",
              "url": "https://adwatak.cloud/id/tools/ovulation-calculator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Kalkulator Kehamilan",
              "url": "https://adwatak.cloud/id/tools/pregnancy-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Penghapus Latar Belakang",
              "url": "https://adwatak.cloud/id/tools/background-remover"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Gambar ke Teks (OCR)",
              "url": "https://adwatak.cloud/id/tools/image-to-text"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Pengubah Ukuran Gambar",
              "url": "https://adwatak.cloud/id/tools/image-resizer"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Kompresor Gambar",
              "url": "https://adwatak.cloud/id/tools/image-compressor"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Gambar ke PDF",
              "url": "https://adwatak.cloud/id/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Pengunduh Thumbnail YouTube",
              "url": "https://adwatak.cloud/id/tools/youtube-thumbnail-downloader"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "Penggabung PDF",
              "url": "https://adwatak.cloud/id/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 17,
              "name": "Pemisah PDF",
              "url": "https://adwatak.cloud/id/tools/pdf-splitter"
        },
        {
              "@type": "ListItem",
              "position": 18,
              "name": "Kompresor PDF",
              "url": "https://adwatak.cloud/id/tools/pdf-compressor"
        },
        {
              "@type": "ListItem",
              "position": 19,
              "name": "PDF ke Word",
              "url": "https://adwatak.cloud/id/tools/pdf-to-word"
        },
        {
              "@type": "ListItem",
              "position": 20,
              "name": "Konverter Word ke PDF",
              "url": "https://adwatak.cloud/id/tools/word-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 21,
              "name": "Konverter PDF ke JPG/PNG",
              "url": "https://adwatak.cloud/id/tools/pdf-to-jpg"
        },
        {
              "@type": "ListItem",
              "position": 22,
              "name": "Analisis Kalori Makanan",
              "url": "https://adwatak.cloud/id/tools/food-calorie-analyzer"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apakah alat PDF dan gambar gratis, dan apa batas penggunaannya?",
        acceptedAnswer: { "@type": "Answer", text: "Ya, semua alat PDF dan gambar gratis tanpa pendaftaran. Batas ukuran file biasanya 20 MB, file diproses di server dan dihapus otomatis setelah satu jam. Konverter Word ke PDF mempertahankan format dan font Arab." },
      },
      {
        "@type": "Question",
        name: "Bagaimana BMI dihitung, dan apakah cocok untuk atlet?",
        acceptedAnswer: { "@type": "Answer", text: "BMI dihitung dengan membagi berat dalam kilogram dengan kuadrat tinggi dalam meter (BMI = kg/m²). Rentang: di bawah 18.5 kurus, 18.5-24.9 normal, 25-29.9 kelebihan berat, 30+ obesitas. Tidak andal untuk atlet berotot karena tidak membedakan otot dan lemak." },
      },
      {
        "@type": "Question",
        name: "Bagaimana penghapus keheningan video bekerja, dan format apa yang didukung?",
        acceptedAnswer: { "@type": "Answer", text: "Alat ini mendeteksi segmen hening dengan menganalisis level audio dan memotongnya otomatis sambil menjaga sinkronisasi. Mendukung MP4, MOV, MP3, dan WAV hingga 500 MB. Anda dapat mengatur ambang keheningan dan durasi minimum sebelum memotong untuk hasil presisi." },
      },
      {
        "@type": "Question",
        name: "Apakah kalkulator ovulasi dan kehamilan akurat, dan bagaimana cara kerjanya?",
        acceptedAnswer: { "@type": "Answer", text: "Kalkulator ovulasi memakai aturan hari ke-14 sebelum haid berikutnya, jadi pada siklus 28 hari ovulasi sekitar hari ke-14. Kalkulator kehamilan menambahkan 280 hari (40 minggu) ke haid terakhir. Hasilnya perkiraan dan bervariasi pada siklus tidak teratur, jadi konfirmasikan ke dokter." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Alat Lainnya</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🌟 Alat Lainnya</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Alat gratis: BMI, kalori, stopwatch, kalkulator usia, dan utilitas lainnya</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {tools.map((t, i) => (
          <a key={i} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <span style={{ fontSize: "2rem" }}>{t.icon}</span>
              <div><div style={{ fontWeight: 700, fontSize: "1rem" }}>{t.title}</div><div style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</div></div>
            </div>
          </a>
        ))}
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Semua alat berjalan di browser Anda. Tidak ada data yang dikirim ke server. <a href="/id" style={{ color: "#2563eb" }}>← Beranda</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Memilih alat harian yang tepat untuk tugas cepat"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Alat harian dirancang untuk tugas singkat yang muncul tiba-tiba: menghitung usia, mengubah satuan, mengecek jumlah kata, atau membuat kode dengan cepat. Karena sifatnya sesaat, yang paling menentukan adalah seberapa cepat alat itu memberi hasil dan apakah hasilnya bisa langsung dipakai. Alat yang menuntut pendaftaran atau unggahan berkas justru menghambat, terutama untuk pekerjaan yang hanya membutuhkan satu angka."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Banyak tugas harian sebenarnya berkaitan dengan konversi atau hitungan dasar. Mengubah ukuran sepatu, menghitung selisih tanggal, atau menyesuaikan resep untuk porsi berbeda semuanya bertumpu pada satu operasi sederhana. Mengenali operasi intinya membantu Anda memilih alat yang benar dan memeriksa hasilnya secara wajar tanpa perlu menghafal rumus."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Kebiasaan memakai alat harian secara aman"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Meski sebagian besar alat berjalan di peramban tanpa mengirim data, tetaplah berhati-hati dengan informasi pribadi. Menghitung usia atau mengubah satuan tidak menuntut nama lengkap atau nomor identitas, jadi cukup masukkan angka yang benar-benar diperlukan. Kebiasaan ini melindungi Anda sekaligus menjaga hasil tetap sederhana."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Biasakan mengecek hasil dengan cara kedua yang sederhana, misalnya membalik operasi konversi atau membandingkan dengan perkiraan kasar. Bila dua cara memberi jarak yang jauh, kemungkinan ada kesalahan satuan. Terakhir, catat pengaturan yang sering dipakai agar tidak perlu mengulang pencarian setiap kali membutuhkannya."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Apakah alat PDF dan gambar gratis, dan apa batas penggunaannya?", a: "Ya, semua alat PDF dan gambar gratis tanpa pendaftaran. Batas ukuran file biasanya 20 MB, file diproses di server dan dihapus otomatis setelah satu jam. Konverter Word ke PDF mempertahankan format dan font Arab." },
          { q: "Bagaimana BMI dihitung, dan apakah cocok untuk atlet?", a: "BMI dihitung dengan membagi berat dalam kilogram dengan kuadrat tinggi dalam meter (BMI = kg/m²). Rentang: di bawah 18.5 kurus, 18.5-24.9 normal, 25-29.9 kelebihan berat, 30+ obesitas. Tidak andal untuk atlet berotot karena tidak membedakan otot dan lemak." },
          { q: "Bagaimana penghapus keheningan video bekerja, dan format apa yang didukung?", a: "Alat ini mendeteksi segmen hening dengan menganalisis level audio dan memotongnya otomatis sambil menjaga sinkronisasi. Mendukung MP4, MOV, MP3, dan WAV hingga 500 MB. Anda dapat mengatur ambang keheningan dan durasi minimum sebelum memotong untuk hasil presisi." },
          { q: "Apakah kalkulator ovulasi dan kehamilan akurat, dan bagaimana cara kerjanya?", a: "Kalkulator ovulasi memakai aturan hari ke-14 sebelum haid berikutnya, jadi pada siklus 28 hari ovulasi sekitar hari ke-14. Kalkulator kehamilan menambahkan 280 hari (40 minggu) ke haid terakhir. Hasilnya perkiraan dan bervariasi pada siklus tidak teratur, jadi konfirmasikan ke dokter." },
        ].map((f, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", background: "#f8fafc", fontWeight: 600, fontSize: "0.95rem" }}>{f.q}</div>
            <div style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#475569", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
