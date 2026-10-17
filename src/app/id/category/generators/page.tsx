import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/generators",
      languages: {
        "ar": "https://adwatak.cloud/category/generators",
        "en": "https://adwatak.cloud/en/category/generators",
        "tr": "https://adwatak.cloud/tr/category/generators",
        "id": "https://adwatak.cloud/id/category/generators",
        "fr": "https://adwatak.cloud/fr/category/generators",
        "x-default": "https://adwatak.cloud/category/generators"
      },
    },

  title: "Generator QR Code, Barcode, Kata Sandi dan Faktur — Gratis",
  description: "Generator gratis: QR code, barcode, kata sandi, faktur, nama",
};

const tools = [
  { title: "Pembuat Kode QR", icon: "🔳", href: "/id/tools/qr-generator", desc: "QR code dari tautan atau teks" },
  { title: "Pembaca Kode QR", icon: "📷", href: "/id/tools/qr-reader", desc: "Baca QR code dari gambar/kamera" },
  { title: "Pembuat Barcode", icon: "📊", href: "/id/tools/barcode-generator", desc: "Barcode untuk produk" },
  { title: "Pembuat Kata Sandi", icon: "🔐", href: "/id/tools/password-generator", desc: "Kata sandi kuat dan acak" },
  { title: "Pembuat Faktur", icon: "🧾", href: "/id/tools/invoice-generator", desc: "Faktur profesional" },
  { title: "Pembuat Tautan WhatsApp", icon: "💬", href: "/id/tools/whatsapp-link", desc: "Tautan langsung ke WhatsApp" },
  { title: "Pembuat Angka Acak", icon: "🎲", href: "/id/tools/random-number", desc: "Angka acak dalam rentang tertentu" },
  { title: "Pembuat Nama", icon: "⚙️", href: "/id/tools/name-generator", desc: "Hasilkan nama Indonesia dan Inggris — untuk proyek, karakter, dan game" },
  { title: "Penulis Esai AI", icon: "⚙️", href: "/id/tools/ai-essay-writer", desc: "Tulis artikel lengkap dengan AI — pilih topik, jenis, dan panjang" },
  { title: "Pembuat Tanda Tangan", icon: "⚙️", href: "/id/tools/signature-maker", desc: "Buat tanda tangan digital profesional — gambar atau ketik tanda tangan Anda dan unduh sebagai PNG transparan gratis" },
];

export default function GeneratorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Generator", "item": "https://adwatak.cloud/id/category/generators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Generator",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Pembuat Kode QR",
              "url": "https://adwatak.cloud/id/tools/qr-generator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Pembaca Kode QR",
              "url": "https://adwatak.cloud/id/tools/qr-reader"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Pembuat Barcode",
              "url": "https://adwatak.cloud/id/tools/barcode-generator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Pembuat Kata Sandi",
              "url": "https://adwatak.cloud/id/tools/password-generator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Pembuat Faktur",
              "url": "https://adwatak.cloud/id/tools/invoice-generator"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Pembuat Tautan WhatsApp",
              "url": "https://adwatak.cloud/id/tools/whatsapp-link"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Pembuat Angka Acak",
              "url": "https://adwatak.cloud/id/tools/random-number"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Pembuat Nama",
              "url": "https://adwatak.cloud/id/tools/name-generator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Penulis Esai AI",
              "url": "https://adwatak.cloud/id/tools/ai-essay-writer"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Pembuat Tanda Tangan",
              "url": "https://adwatak.cloud/id/tools/signature-maker"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Generator</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>⚡ Generator</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Generator gratis: QR code, barcode, kata sandi, faktur, nama</p>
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
    </div>
  );
}
