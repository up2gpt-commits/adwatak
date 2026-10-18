import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/converters",
      languages: {
        "ar": "https://adwatak.cloud/category/converters",
        "en": "https://adwatak.cloud/en/category/converters",
        "tr": "https://adwatak.cloud/tr/category/converters",
        "id": "https://adwatak.cloud/id/category/converters",
        "fr": "https://adwatak.cloud/fr/category/converters",
        "x-default": "https://adwatak.cloud/category/converters"
      },
    },

  title: "Konverter — Tanggal, Mata Uang, Satuan",
  description: "Konverter: gabung PDF, gambar ke PDF, satuan, warna, Hijriah ke Masehi, mata uang, piksel, suhu, dan zona waktu dalam satu tempat untuk konversi cepat.",
};

const tools = [
  { title: "Konverter Mata Uang", icon: "💱", href: "/id/tools/currency-converter", desc: "Konversi mata uang dengan kurs langsung" },
  { title: "Konverter Satuan", icon: "📏", href: "/id/tools/unit-converter", desc: "Panjang, berat, suhu, volume" },
  { title: "Konverter Warna", icon: "🎨", href: "/id/tools/color-converter", desc: "HEX ↔ RGB ↔ HSL" },
  { title: "Konversi Hijriah ↔ Masehi", icon: "📅", href: "/id/tools/hijri-converter", desc: "Konversi tanggal Hijriah dan Masehi" },
  { title: "Konverter Piksel", icon: "🔄", href: "/id/tools/pixel-converter", desc: "Konversi piksel ke sentimeter, inci, dan titik — dan sebaliknya" },
  { title: "Konverter Suhu", icon: "🔄", href: "/id/tools/temperature-converter", desc: "Konversi suhu antara Celsius, Fahrenheit, dan Kelvin" },
  { title: "Konverter Zona Waktu", icon: "🔄", href: "/id/tools/timezone-converter", desc: "Konversi waktu antara zona waktu berbeda — dukungan untuk 100+ kota" },
];

export default function ConvertersCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Konverter", "item": "https://adwatak.cloud/id/category/converters" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Konverter",
    numberOfItems: 7,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Konverter Mata Uang",
              "url": "https://adwatak.cloud/id/tools/currency-converter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Konverter Satuan",
              "url": "https://adwatak.cloud/id/tools/unit-converter"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Konverter Warna",
              "url": "https://adwatak.cloud/id/tools/color-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Konversi Hijriah ↔ Masehi",
              "url": "https://adwatak.cloud/id/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Konverter Piksel",
              "url": "https://adwatak.cloud/id/tools/pixel-converter"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Konverter Suhu",
              "url": "https://adwatak.cloud/id/tools/temperature-converter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Konverter Zona Waktu",
              "url": "https://adwatak.cloud/id/tools/timezone-converter"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Bagaimana cara mengonversi tanggal Hijriah dan Masehi secara akurat?",
        acceptedAnswer: { "@type": "Answer", text: "Gunakan konverter Hijriah ↔ Masehi yang mengikuti kalender Umm al-Qura. Masukkan tanggal lengkap (hari/bulan/tahun) untuk hasil instan. Konversinya aritmetik, bukan perkiraan, tetapi perbedaan rukyat dapat menggeser satu hari ±1, jadi verifikasi sebelum tanggal resmi." },
      },
      {
        "@type": "Question",
        name: "Rumus apa yang dipakai untuk konversi suhu?",
        acceptedAnswer: { "@type": "Answer", text: "Rumus: Celsius ke Fahrenheit = (°C × 9/5) + 32; Fahrenheit ke Celsius = (°F − 32) × 5/9; Kelvin = °C + 273.15. Alat menerapkannya dengan presisi desimal dan mendukung konversi tiga arah antara Celsius, Fahrenheit, dan Kelvin tanpa pembulatan perantara." },
      },
      {
        "@type": "Question",
        name: "Bisakah beberapa gambar digabung menjadi satu PDF?",
        acceptedAnswer: { "@type": "Answer", text: "Bisa. Alat Image to PDF menerima JPG, PNG, dan WebP serta mengubah tiap gambar menjadi satu halaman sesuai urutan unggah. Atur urutan file sebelum konversi karena urutan menentukan susunan halaman, lalu unduh satu PDF siap cetak atau bagikan." },
      },
      {
        "@type": "Question",
        name: "Bagaimana mengonversi zona waktu termasuk waktu musim panas?",
        acceptedAnswer: { "@type": "Answer", text: "Masukkan waktu, pilih zona asal dan tujuan; alat memakai basis data zona waktu IANA dan menghitung selisih UTC otomatis, termasuk waktu musim panas. Contoh: 12:00 Riyadh (UTC+3) = 09:00 London saat musim panas (UTC+1). Periksa tanggal di sekitar perubahan jam." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Konverter</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🔄 Konverter</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Konverter gratis: mata uang, satuan, warna, tanggal Hijriah</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Semua konversi dilakukan di browser Anda. Tidak ada data yang dikirim ke server. <a href="/id" style={{ color: "#2563eb" }}>← Beranda</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Memahami cara kerja konverter satuan dan mata uang"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Konverter satuan bekerja dengan mengalikan nilai masukan dengan faktor konversi tetap yang menghubungkan dua satuan. Misalnya satu inci sama dengan 2,54 sentimeter, jadi memasukkan sepuluh inci menghasilkan 25,4 cm. Konversi panjang, berat, dan volume memakai faktor yang ditetapkan secara internasional sehingga hasilnya konsisten. Untuk mata uang, sumbernya berbeda karena nilainya bergantung pada kurs langsung yang bergerak setiap hari, sehingga angka yang Anda lihat hanya berlaku pada saat pengambilan data. Selalu periksa waktu pembaruan kurs sebelum memakai hasilnya untuk transaksi."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Agar hasilnya tepat, tulis angka tanpa pemisah ribuan dan pilih satuan asal serta satuan tujuan dengan benar. Konverter satuan tidak mengubah besaran fisika, hanya menyatakan ulang nilai yang sama dalam satuan lain. Kesalahan paling umum adalah tertukar antara ons dan ons metrik, atau antara galon Amerika Serikat dan galon imperial, yang selisihnya cukup besar. Jika Anda mengonversi resep masakan, periksa dulu apakah negara asal resep memakai sistem imperial atau metrik. Gunakan konverter satuan untuk kebutuhan sehari-hari, dan pakai konverter mata uang hanya sebagai perkiraan."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Kapan memakai konverter suhu, warna, dan zona waktu"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Konverter suhu memakai rumus baku, bukan faktor pengali sederhana. Dari Celsius ke Fahrenheit rumusnya adalah suhu dikali 1,8 lalu ditambah 32. Dari Celsius ke Kelvin cukup ditambah 273,15 karena nol Kelvin setara dengan minus 273,15 derajat Celsius. Ini penting sebab titik nol kedua skala tidak sama, sehingga pengali saja tidak cukup. Untuk konverter warna, nilai HEX, RGB, dan HSL menggambarkan warna yang sama melalui tiga cara penyajian, dan perubahan kecil pada satu kanal dapat menggeser tampilan secara nyata."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Konverter zona waktu lebih rumit karena selisih antar kota tidak tetap sepanjang tahun. Waktu musim panas membuat sebagian negara menggeser jamnya satu jam, jadi selisih Jakarta dan London bisa berubah pada bulan tertentu. Selalu sertakan tanggal saat mengonversi agar pergeseran itu diperhitungkan. Untuk tanggal, konversi Hijriah dan Masehi memakai kalender bulan yang panjang bulannya bergantian 29 dan 30 hari, sehingga tanggal Hijriah bergeser sekitar sebelas hari lebih awal setiap tahun Masehi. Pilih konverter yang menyebut dasar perhitungannya, dan gunakan konverter piksel ketika menyiapkan gambar untuk cetak."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Bagaimana cara mengonversi tanggal Hijriah dan Masehi secara akurat?", a: "Gunakan konverter Hijriah ↔ Masehi yang mengikuti kalender Umm al-Qura. Masukkan tanggal lengkap (hari/bulan/tahun) untuk hasil instan. Konversinya aritmetik, bukan perkiraan, tetapi perbedaan rukyat dapat menggeser satu hari ±1, jadi verifikasi sebelum tanggal resmi." },
          { q: "Rumus apa yang dipakai untuk konversi suhu?", a: "Rumus: Celsius ke Fahrenheit = (°C × 9/5) + 32; Fahrenheit ke Celsius = (°F − 32) × 5/9; Kelvin = °C + 273.15. Alat menerapkannya dengan presisi desimal dan mendukung konversi tiga arah antara Celsius, Fahrenheit, dan Kelvin tanpa pembulatan perantara." },
          { q: "Bisakah beberapa gambar digabung menjadi satu PDF?", a: "Bisa. Alat Image to PDF menerima JPG, PNG, dan WebP serta mengubah tiap gambar menjadi satu halaman sesuai urutan unggah. Atur urutan file sebelum konversi karena urutan menentukan susunan halaman, lalu unduh satu PDF siap cetak atau bagikan." },
          { q: "Bagaimana mengonversi zona waktu termasuk waktu musim panas?", a: "Masukkan waktu, pilih zona asal dan tujuan; alat memakai basis data zona waktu IANA dan menghitung selisih UTC otomatis, termasuk waktu musim panas. Contoh: 12:00 Riyadh (UTC+3) = 09:00 London saat musim panas (UTC+1). Periksa tanggal di sekitar perubahan jam." },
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
