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

  title: "Kalkulator Keuangan",
  description: "Kalkulator keuangan gratis: KPR, pinjaman pribadi, EMI, bunga majemuk, margin keuntungan, gaji, PPN, harga emas",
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
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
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
    </div>
  );
}
