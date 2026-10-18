import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/calculators",
      languages: {
        "ar": "https://adwatak.cloud/category/calculators",
        "en": "https://adwatak.cloud/en/category/calculators",
        "tr": "https://adwatak.cloud/tr/category/calculators",
        "id": "https://adwatak.cloud/id/category/calculators",
        "fr": "https://adwatak.cloud/fr/category/calculators",
        "x-default": "https://adwatak.cloud/category/calculators"
      },
    },

  title: "Kalkulator Keuangan — Pinjaman, PPN, Gaji",
  description: "Kalkulator keuangan: KPR, pinjaman, EMI, bunga majemuk, margin laba, gaji UEA dan Arab Saudi, kalkulator gaji, harga emas dan mata uang hari ini.",
};

const tools = [
  { title: "Kalkulator KPR", icon: "🏠", href: "/id/tools/mortgage-calculator", desc: "Cicilan bulanan dan perhitungan amortisasi" },
  { title: "Kalkulator Pinjaman", icon: "💰", href: "/id/tools/loan-calculator", desc: "Bunga pinjaman dan total pembayaran kembali" },
  { title: "Kalkulator EMI", icon: "🧮", href: "/id/tools/emi-calculator", desc: "Cicilan Bulanan Tetap (EMI)" },
  { title: "Kalkulator Bunga Majemuk", icon: "📈", href: "/id/tools/compound-interest", desc: "Perhitungan pertumbuhan investasi" },
  { title: "Kalkulator Margin Keuntungan", icon: "📐", href: "/id/tools/profit-margin", desc: "Margin dan rasio keuntungan" },
  { title: "Kalkulator Gaji UAE", icon: "🇦🇪", href: "/id/tools/uae-salary-calculator", desc: "Gaji bersih setelah potongan pensiun dan asuransi" },
  { title: "Kalkulator Gaji Bersih", icon: "💵", href: "/id/tools/salary-calculator", desc: "Gaji setelah potongan" },
  { title: "Kalkulator PPN", icon: "🏛️", href: "/id/tools/vat-calculator", desc: "Tambah atau kurangi PPN" },
  { title: "Kalkulator Emas", icon: "🥇", href: "/id/tools/gold-calculator", desc: "Nilai emas dan harga per gram" },
  { title: "Kalkulator Cicilan", icon: "📊", href: "/id/tools/installment-calculator", desc: "Rencana cicilan pembelian" },
  { title: "Harga Emas & Mata Uang Hari Ini", icon: "🧮", href: "/id/tools/gold-and-currency-prices", desc: "Harga emas langsung dalam USD, SAR dan EGP dengan tabel nilai tukar mata uang Arab dan dunia" },
  { title: "Kalkulator Cicilan Mobil", icon: "🧮", href: "/id/tools/car-installment", desc: "Hitung cicilan pembiayaan mobil — dengan uang muka, suku bunga, dan jangka waktu" },
  { title: "Kalkulator Durasi Tanggal", icon: "🧮", href: "/id/tools/date-duration", desc: "Hitung perbedaan antara dua tanggal dalam hari, bulan, dan tahun" },
  { title: "Kalkulator Berat Ideal", icon: "🧮", href: "/id/tools/ideal-weight", desc: "Hitung berat ideal Anda berdasarkan tinggi, usia, dan jenis kelamin" },
  { title: "Kalkulator Persentase", icon: "🧮", href: "/id/tools/percentage-calculator", desc: "Hitung persentase tiga cara — cepat dan akurat" },
  { title: "Kalkulator Gaji Arab Saudi", icon: "🧮", href: "/id/tools/saudi-salary-calculator", desc: "Hitung gaji bersih Anda di Arab Saudi dengan potongan asuransi sosial GOSI dan Saned — gratis, tanpa daftar" },
];

export default function CalculatorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Kalkulator Keuangan", "item": "https://adwatak.cloud/id/category/calculators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Kalkulator Keuangan",
    numberOfItems: 16,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Kalkulator KPR",
              "url": "https://adwatak.cloud/id/tools/mortgage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Kalkulator Pinjaman",
              "url": "https://adwatak.cloud/id/tools/loan-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Kalkulator EMI",
              "url": "https://adwatak.cloud/id/tools/emi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Kalkulator Bunga Majemuk",
              "url": "https://adwatak.cloud/id/tools/compound-interest"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Kalkulator Margin Keuntungan",
              "url": "https://adwatak.cloud/id/tools/profit-margin"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Kalkulator Gaji UAE",
              "url": "https://adwatak.cloud/id/tools/uae-salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Kalkulator Gaji Bersih",
              "url": "https://adwatak.cloud/id/tools/salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Kalkulator PPN",
              "url": "https://adwatak.cloud/id/tools/vat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Kalkulator Emas",
              "url": "https://adwatak.cloud/id/tools/gold-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Kalkulator Cicilan",
              "url": "https://adwatak.cloud/id/tools/installment-calculator"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Harga Emas & Mata Uang Hari Ini",
              "url": "https://adwatak.cloud/id/tools/gold-and-currency-prices"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Kalkulator Cicilan Mobil",
              "url": "https://adwatak.cloud/id/tools/car-installment"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Kalkulator Durasi Tanggal",
              "url": "https://adwatak.cloud/id/tools/date-duration"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Kalkulator Berat Ideal",
              "url": "https://adwatak.cloud/id/tools/ideal-weight"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Kalkulator Persentase",
              "url": "https://adwatak.cloud/id/tools/percentage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "Kalkulator Gaji Arab Saudi",
              "url": "https://adwatak.cloud/id/tools/saudi-salary-calculator"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Bagaimana kalkulator pinjaman menghitung cicilan bulanan saya?",
        acceptedAnswer: { "@type": "Answer", text: "Rumus anuitas digunakan: cicilan = pokok × (bunga bulanan ÷ (1 − (1 + bunga bulanan)^−jumlah bulan)). Masukkan jumlah pinjaman, tenor dalam tahun, dan suku bunga tahunan untuk melihat cicilan bulanan dan total bunga selama masa pelunasan." },
      },
      {
        "@type": "Question",
        name: "Apa perbedaan kalkulator gaji UEA dan Arab Saudi?",
        acceptedAnswer: { "@type": "Answer", text: "Kalkulator UEA memotong asuransi sosial GPSSA bila berlaku, sedangkan kalkulator Saudi menerapkan GOSI 9,75% untuk warga Saudi dan memasukkan tunjangan perumahan. Masukkan gaji pokok dan tunjangan untuk melihat gaji bersih setelah potongan." },
      },
      {
        "@type": "Question",
        name: "Bagaimana menghitung PPN 15% pada suatu jumlah?",
        acceptedAnswer: { "@type": "Answer", text: "Untuk menambah PPN, kalikan jumlah dengan 1,15; untuk memisahkannya dari total termasuk PPN, bagi dengan 1,15. Kalkulator PPN langsung menampilkan nilai sebelum pajak, nilai pajak, dan total akhir, mendukung tarif 5% dan 15% serta tarif khusus." },
      },
      {
        "@type": "Question",
        name: "Bagaimana kalkulator bunga majemuk menumbuhkan uang saya?",
        acceptedAnswer: { "@type": "Answer", text: "Rumusnya A = P × (1 + r/n)^(n×t), dengan P pokok, r suku bunga tahunan, n frekuensi penggabungan, dan t tahun. Masukkan jumlah, bunga, tenor, dan frekuensi untuk membandingkan dengan bunga sederhana dan melihat efek penggabungan bulanan atau tahunan." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Kalkulator Keuangan</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>💰 Kalkulator Keuangan</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Kalkulator keuangan gratis: KPR, pinjaman pribadi, EMI, bunga majemuk, margin keuntungan, gaji, PPN, harga emas</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Semua perhitungan dilakukan di browser Anda. Tidak ada data yang dikirim ke server. <a href="/id" style={{ color: "#2563eb" }}>← Beranda</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Memilih kalkulator keuangan yang tepat untuk kebutuhan Anda"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Setiap pertanyaan keuangan menuntut alat yang berbeda. Saat mengambil kredit rumah atau kendaraan, rumus angsuran tetap menunjukkan besar cicilan bulanan sekaligus total bunga, dan membaca keduanya bersama mencegah Anda hanya melihat cicilan lalu memanjangkan tenor tanpa sadar biayanya. Untuk pembelian sekali jalan, kalkulator pajak memisahkan nilai sebelum pajak, besarnya pajak, dan total akhir, dengan pilihan tarif yang bisa disesuaikan."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Di sisi tabungan dan investasi, kalkulator bunga majemuk memproyeksikan pokok beserta bunganya dan memperlihatkan pengaruh frekuensi pemajemukan. Kalkulator gaji memperhitungkan potongan yang berbeda di tiap negara, sedangkan untuk perdagangan dan ritel, kalkulator margin keuntungan memperjelas hubungan antara harga pokok dan harga jual. Alat emas mengubah gram dan suku menjadi nilai uang mengikuti kurs terkini."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Hal yang perlu diperhatikan saat membaca hasil"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Setiap perhitungan hanya sekuat angka yang Anda masukkan. Apakah suku bunga dimasukkan per tahun atau per bulan, dan apakah tenor diisi dalam bulan atau tahun, langsung mengubah hasil; periksa satuannya lebih dulu. Rumus kredit mengasumsikan suku bunga tetap, sehingga pada produk berbunga mengambang cicilan dapat berubah dan angka yang muncul adalah perkiraan, bukan batas yang pasti."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Tarif pajak dan iuran mengikuti aturan yang berlaku dan bisa diperbarui dari waktu ke waktu, jadi untuk keperluan resmi cocokkan dengan ketentuan terbaru dari lembaga terkait. Hasil bunga majemuk tidak memperhitungkan setoran tambahan, penarikan dini, atau biaya, dan bukan merupakan nasihat investasi. Karena semua perhitungan berjalan di peramban Anda, angka yang Anda ketik tidak dikirim ke peladen, namun hindari memasukkan data pribadi pada perangkat bersama."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Bagaimana kalkulator pinjaman menghitung cicilan bulanan saya?", a: "Rumus anuitas digunakan: cicilan = pokok × (bunga bulanan ÷ (1 − (1 + bunga bulanan)^−jumlah bulan)). Masukkan jumlah pinjaman, tenor dalam tahun, dan suku bunga tahunan untuk melihat cicilan bulanan dan total bunga selama masa pelunasan." },
          { q: "Apa perbedaan kalkulator gaji UEA dan Arab Saudi?", a: "Kalkulator UEA memotong asuransi sosial GPSSA bila berlaku, sedangkan kalkulator Saudi menerapkan GOSI 9,75% untuk warga Saudi dan memasukkan tunjangan perumahan. Masukkan gaji pokok dan tunjangan untuk melihat gaji bersih setelah potongan." },
          { q: "Bagaimana menghitung PPN 15% pada suatu jumlah?", a: "Untuk menambah PPN, kalikan jumlah dengan 1,15; untuk memisahkannya dari total termasuk PPN, bagi dengan 1,15. Kalkulator PPN langsung menampilkan nilai sebelum pajak, nilai pajak, dan total akhir, mendukung tarif 5% dan 15% serta tarif khusus." },
          { q: "Bagaimana kalkulator bunga majemuk menumbuhkan uang saya?", a: "Rumusnya A = P × (1 + r/n)^(n×t), dengan P pokok, r suku bunga tahunan, n frekuensi penggabungan, dan t tahun. Masukkan jumlah, bunga, tenor, dan frekuensi untuk membandingkan dengan bunga sederhana dan melihat efek penggabungan bulanan atau tahunan." },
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
