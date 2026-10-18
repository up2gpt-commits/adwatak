import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/text",
      languages: {
        "ar": "https://adwatak.cloud/category/text",
        "en": "https://adwatak.cloud/en/category/text",
        "tr": "https://adwatak.cloud/tr/category/text",
        "id": "https://adwatak.cloud/id/category/text",
        "fr": "https://adwatak.cloud/fr/category/text",
        "x-default": "https://adwatak.cloud/category/text"
      },
    },

  title: "Alat Teks — Kata dan Huruf",
  description: "Alat teks untuk hitung kata, ubah huruf besar-kecil, angka ke kata, Arabic Lorem Ipsum, pembersih dan pembanding teks, cek plagiarisme, tata bahasa, parafrase.",
};

const tools = [
  { title: "Penghitung Kata & Karakter", icon: "📝", href: "/id/tools/word-counter", desc: "Hitung kata, karakter, kalimat" },
  { title: "Konversi Huruf Teks", icon: "🔤", href: "/id/tools/text-case", desc: "Besar/kecil huruf (Upper/Lower/Title)" },
  { title: "Angka ke Huruf", icon: "🔢", href: "/id/tools/number-to-words", desc: "Konversi angka ke kata bahasa Indonesia" },
  { title: "Pembersih Teks", icon: "🧹", href: "/id/tools/text-cleaner", desc: "Hapus spasi berlebih dan tag" },
  { title: "Perbandingan Teks", icon: "⚖️", href: "/id/tools/text-compare", desc: "Temukan perbedaan dua teks" },
  { title: "Detektor Konten AI", icon: "🤖", href: "/id/tools/ai-content-detector", desc: "Deteksi teks AI vs manusia" },
  { title: "Pemeriksa Plagiarisme", icon: "🚫", href: "/id/tools/plagiarism-checker", desc: "Cek orisinalitas teks" },
  { title: "Pemeriksa Tata Bahasa", icon: "📝", href: "/id/tools/grammar-checker", desc: "Periksa ejaan dan tata bahasa" },
  { title: "Alat Parafrase", icon: "✏️", href: "/id/tools/paraphrasing-tool", desc: "Tulis ulang teks dengan gaya baru" },
  { title: "Tes Kecepatan Mengetik", icon: "⌨️", href: "/id/tools/typing-test", desc: "Kecepatan mengetik (KPM)" },
  { title: "Penghitung Karakter Sosmed", icon: "📱", href: "/id/tools/social-character-counter", desc: "Twitter, Instagram, TikTok" },
  { title: "Lorem Ipsum Arab", icon: "📄", href: "/id/tools/arabic-lorem", desc: "Teks placeholder Arab" },
  { title: "Generator Lorem Ipsum Inggris", icon: "📝", href: "/id/tools/lorem-ipsum", desc: "Hasilkan teks placeholder Lorem Ipsum bahasa Inggris — paragraf acak untuk mockup, desain, dan prototipe" },
  { title: "Pembuat Bio", icon: "📝", href: "/id/tools/bio-generator", desc: "Buat bio yang menarik — untuk media sosial dan profil profesional" },
  { title: "Pemeriksa Resume ATS", icon: "📝", href: "/id/tools/ats-resume-checker", desc: "Analisis resume Anda terhadap deskripsi pekerjaan — pencocokan kata kunci, skor kecocokan, dan saran optimasi" },
];

export default function TextCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Alat Teks", "item": "https://adwatak.cloud/id/category/text" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alat Teks",
    numberOfItems: 15,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Penghitung Kata & Karakter",
              "url": "https://adwatak.cloud/id/tools/word-counter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Konversi Huruf Teks",
              "url": "https://adwatak.cloud/id/tools/text-case"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Angka ke Huruf",
              "url": "https://adwatak.cloud/id/tools/number-to-words"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Pembersih Teks",
              "url": "https://adwatak.cloud/id/tools/text-cleaner"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Perbandingan Teks",
              "url": "https://adwatak.cloud/id/tools/text-compare"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Detektor Konten AI",
              "url": "https://adwatak.cloud/id/tools/ai-content-detector"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Pemeriksa Plagiarisme",
              "url": "https://adwatak.cloud/id/tools/plagiarism-checker"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Pemeriksa Tata Bahasa",
              "url": "https://adwatak.cloud/id/tools/grammar-checker"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Alat Parafrase",
              "url": "https://adwatak.cloud/id/tools/paraphrasing-tool"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Tes Kecepatan Mengetik",
              "url": "https://adwatak.cloud/id/tools/typing-test"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Penghitung Karakter Sosmed",
              "url": "https://adwatak.cloud/id/tools/social-character-counter"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Lorem Ipsum Arab",
              "url": "https://adwatak.cloud/id/tools/arabic-lorem"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Generator Lorem Ipsum Inggris",
              "url": "https://adwatak.cloud/id/tools/lorem-ipsum"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Pembuat Bio",
              "url": "https://adwatak.cloud/id/tools/bio-generator"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Pemeriksa Resume ATS",
              "url": "https://adwatak.cloud/id/tools/ats-resume-checker"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Bagaimana penghitung kata menangani teks Arab dan Inggris?",
        acceptedAnswer: { "@type": "Answer", text: "Alat menghitung kata dipisah spasi, karakter dengan dan tanpa spasi, kalimat, paragraf, serta waktu baca 200 kata/menit. Batas input biasanya 100.000 karakter. Teks Arab dihitung berdasarkan spasi aktual, dan harakat ikut dihitung sebagai karakter kecuali dihapus lebih dulu." },
      },
      {
        "@type": "Question",
        name: "Apa perbedaan mode konversi huruf besar-kecil?",
        acceptedAnswer: { "@type": "Answer", text: "UPPERCASE membuat semua huruf kapital, lowercase membuat kecil, Title Case mengapitalkan tiap kata, Sentence case hanya awal kalimat. Mode pengembang seperti camelCase, snake_case, dan kebab-case berguna untuk penamaan variabel dan file, langsung diterapkan pada teks yang ditempel." },
      },
      {
        "@type": "Question",
        name: "Bagaimana cara kerja konverter Angka ke Kata?",
        acceptedAnswer: { "@type": "Answer", text: "Alat mengubah angka menjadi kata tertulis, misalnya 1250 menjadi seribu dua ratus lima puluh, mendukung bentuk maskulin/feminin Arab dan pecahan desimal. Biasanya menangani angka hingga triliunan dan dipakai pada cek serta dokumen resmi untuk mencegah pemalsuan angka." },
      },
      {
        "@type": "Question",
        name: "Seberapa akurat Detektor Konten AI dan Pemeriksa Plagiarisme?",
        acceptedAnswer: { "@type": "Answer", text: "Detektor AI memberi skor probabilitas, bukan putusan pasti, dan sering salah menilai teks pendek atau hasil editan manusia. Pemeriksa plagiarisme gratis membandingkan dengan basis data terbatas, jadi anggap hasilnya indikator awal dan verifikasi kutipan secara manual sebelum dipakai akademis." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Alat Teks</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📝 Alat Teks</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Alat teks gratis: penghitung kata, konversi huruf, pemeriksa plagiarisme</p>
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
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Memilih alat teks sesuai kebutuhan"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Alat teks bekerja pada lapisan yang berbeda. Penghitung Kata & Karakter menghitung jumlah kata, karakter, dan kalimat sekaligus, sementara Konversi Huruf Teks mengubah besar kecil huruf menjadi upper, lower, atau title case. Pembersih Teks merapikan spasi berlebih dan menghapus tag, lalu Perbandingan Teks menandai perbedaan antara dua versi tulisan. Untuk kebutuhan singkat seperti caption, Penghitung Karakter Sosmed menunjukkan sisa kuota Twitter, Instagram, dan TikTok."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Beberapa alat menilai kualitas, bukan sekadar mengubah. Pemeriksa Tata Bahasa memeriksa ejaan dan susunan kalimat, Alat Parafrase menulis ulang teks dengan gaya baru, dan Pemeriksa Resume ATS mencocokkan kata kunci resume dengan deskripsi pekerjaan lalu memberi skor kecocokan. Untuk teks pendek, Pembuat Bio menyusun profil menarik, sedangkan Lorem Ipsum Arab dan Generator Lorem Ipsum Inggris menyediakan teks contoh untuk desain. Detektor Konten AI dan Pemeriksa Plagiarisme melengkapi pemeriksaan orisinalitas."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Cara kerja pengolahan dan penilaian teks"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Tes Kecepatan Mengetik mengukur kecepatan dalam kata per menit, disingkat KPM. Caranya, jumlah kata yang benar dibagi waktu mengetik dalam menit. Jika Anda mengetik 240 kata dalam empat menit, hasilnya 60 KPM. Akurasi dihitung dari persentase karakter yang benar; kecepatan tinggi dengan banyak salah ketik tetap kurang berguna karena harus diperbaiki. Karena itu, berlatihlah mengetik tanpa melihat papan tombol agar akurasi dan kecepatan naik bersamaan."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Konverter Angka ke Huruf mengubah angka menjadi kata bahasa Indonesia mengikuti aturan penamaan bilangan, misalnya ribuan, juta, dan miliar, sehingga berguna untuk menulis nominal pada dokumen resmi. Pembersih Teks perlu dijalankan sebelum penghitungan karena spasi ganda dan karakter tak terlihat membuat jumlah kata membengkak. Setelah teks bersih, Pemeriksa Tata Bahasa dan Alat Parafrase bekerja lebih baik. Untuk konten panjang, periksa juga hasil Detektor Konten AI agar nada tulisan tetap alami."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Bagaimana penghitung kata menangani teks Arab dan Inggris?", a: "Alat menghitung kata dipisah spasi, karakter dengan dan tanpa spasi, kalimat, paragraf, serta waktu baca 200 kata/menit. Batas input biasanya 100.000 karakter. Teks Arab dihitung berdasarkan spasi aktual, dan harakat ikut dihitung sebagai karakter kecuali dihapus lebih dulu." },
          { q: "Apa perbedaan mode konversi huruf besar-kecil?", a: "UPPERCASE membuat semua huruf kapital, lowercase membuat kecil, Title Case mengapitalkan tiap kata, Sentence case hanya awal kalimat. Mode pengembang seperti camelCase, snake_case, dan kebab-case berguna untuk penamaan variabel dan file, langsung diterapkan pada teks yang ditempel." },
          { q: "Bagaimana cara kerja konverter Angka ke Kata?", a: "Alat mengubah angka menjadi kata tertulis, misalnya 1250 menjadi seribu dua ratus lima puluh, mendukung bentuk maskulin/feminin Arab dan pecahan desimal. Biasanya menangani angka hingga triliunan dan dipakai pada cek serta dokumen resmi untuk mencegah pemalsuan angka." },
          { q: "Seberapa akurat Detektor Konten AI dan Pemeriksa Plagiarisme?", a: "Detektor AI memberi skor probabilitas, bukan putusan pasti, dan sering salah menilai teks pendek atau hasil editan manusia. Pemeriksa plagiarisme gratis membandingkan dengan basis data terbatas, jadi anggap hasilnya indikator awal dan verifikasi kutipan secara manual sebelum dipakai akademis." },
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
