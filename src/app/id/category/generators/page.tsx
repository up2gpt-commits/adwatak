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

  title: "Generator — QR, Barcode, Faktur",
  description: "Generator: pembuat kode QR, tautan WhatsApp, pembuat kata sandi, pembuat invoice, pembuat angka dan nama acak, pembuat barcode, pembaca QR, dan penulis esai AI.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apakah pembuat kata sandi benar-benar aman, dan berapa karakter yang sebaiknya dipakai?",
        acceptedAnswer: { "@type": "Answer", text: "Alat ini berjalan sepenuhnya di browser Anda, jadi tidak ada data yang dikirim ke server. Gunakan minimal 16 karakter campuran huruf, angka, dan simbol: ruang pencariannya sekitar 94^16, sehingga tebakan brute-force tidak praktis bahkan dengan miliaran percobaan per detik." },
      },
      {
        "@type": "Question",
        name: "Berapa ukuran file maksimum yang diterima Pembaca Kode QR?",
        acceptedAnswer: { "@type": "Answer", text: "Sebagian besar pembaca gratis menerima gambar hingga 5–10 MB dalam format PNG, JPG, atau WEBP. Agar pembacaan andal, pastikan kode memenuhi minimal 60% gambar dan pencahayaan merata, karena kontras rendah dan blur adalah penyebab utama kegagalan pindai." },
      },
      {
        "@type": "Question",
        name: "Bagaimana Pembuat Faktur membuat PDF, dan apakah data saya privat?",
        acceptedAnswer: { "@type": "Answer", text: "PDF dibuat di sisi klien dengan JavaScript lalu diunduh langsung ke perangkat Anda, jadi data klien tidak pernah masuk server. Sertakan nomor faktur unik, tanggal jatuh tempo, dan tarif pajak (mis. 11% atau 20%), lalu simpan salinan lokal karena menghapus data browser menghilangkan draf." },
      },
      {
        "@type": "Question",
        name: "Bisakah Pembuat Angka Acak menghasilkan angka unik dalam suatu rentang?",
        acceptedAnswer: { "@type": "Answer", text: "Ya, aktifkan mode tanpa pengulangan, tentukan rentang (mis. 1–100) dan jumlahnya. Alat ini memakai crypto.getRandomValues untuk keacakan yang adil, dan jumlah tidak bisa melebihi ukuran rentang, jadi dari 1–100 Anda maksimal meminta 100 angka." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Memilih pembuat kode dan data yang aman"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Pembuat kode QR mengubah tautan atau teks menjadi pola kotak yang bisa dipindai kamera. Semakin panjang teks, semakin rapat polanya, sehingga kode sulit dibaca dari jauh. Karena itu pendekkan tautan lebih dahulu jika isinya terlalu panjang. Pembaca kode QR bekerja sebaliknya, gambar atau kamera dibaca lalu isinya ditampilkan. Barcode satu dimensi lebih cocok untuk nomor produk yang pendek, sedangkan kode QR menampung lebih banyak karakter dan memiliki koreksi galat. Untuk kata sandi, pilih panjang minimal dua belas karakter dan gabungkan huruf besar, huruf kecil, angka, serta simbol."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Pembuat kata sandi menghasilkan nilai acak dari ruang karakter yang luas, semakin banyak karakter yang dipakai semakin besar jumlah kemungkinan kombinasi sehingga semakin sulit ditebak. Jangan memakai kembali kata sandi yang sama di beberapa layanan. Pembuat angka acak berguna untuk undian, dan jika opsi unik dipilih, angka yang keluar tidak akan berulang dalam satu rentang. Untuk dokumen, pembuat faktur menyusun nomor, tanggal, dan rincian barang lalu mengekspornya menjadi berkas yang siap dikirim. Periksa nomor faktur agar tidak bertabrakan dengan arsip lama."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Kapan memakai generator teks dan dokumen"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Pembuat tautan WhatsApp menyusun alamat yang langsung membuka percakapan dengan nomor tertentu, dan Anda bisa menyisipkan pesan awal di dalamnya. Ini berguna untuk tombol pemesanan di situs atau undangan. Pembuat nama membantu mencari nama untuk proyek, karakter, atau merek, dan hasilnya bisa diacak berulang sampai ada yang cocok. Penulis esai AI menyusun kerangka dan paragraf dari topik yang Anda tentukan, tetapi hasilnya perlu diperiksa faktanya sebelum dipakai. Pembuat tanda tangan mengubah coretan atau ketikan menjadi gambar latar transparan untuk dokumen digital."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Untuk membuat tanda tangan, gambar dengan tetikus atau jari pada area yang disediakan, lalu unduh sebagai PNG transparan agar bisa ditempel di atas kop surat. Untuk faktur, isi identitas penjual dan pembeli secara lengkap supaya dokumen sah secara administratif. Jangan memasukkan data pribadi yang sensitif ke generator daring bila tidak diperlukan, dan simpan salinan hasilnya di perangkat sendiri. Bila hanya butuh nomor acak sederhana untuk pengujian, generator angka acak sudah cukup tanpa perangkat tambahan."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Apakah pembuat kata sandi benar-benar aman, dan berapa karakter yang sebaiknya dipakai?", a: "Alat ini berjalan sepenuhnya di browser Anda, jadi tidak ada data yang dikirim ke server. Gunakan minimal 16 karakter campuran huruf, angka, dan simbol: ruang pencariannya sekitar 94^16, sehingga tebakan brute-force tidak praktis bahkan dengan miliaran percobaan per detik." },
          { q: "Berapa ukuran file maksimum yang diterima Pembaca Kode QR?", a: "Sebagian besar pembaca gratis menerima gambar hingga 5–10 MB dalam format PNG, JPG, atau WEBP. Agar pembacaan andal, pastikan kode memenuhi minimal 60% gambar dan pencahayaan merata, karena kontras rendah dan blur adalah penyebab utama kegagalan pindai." },
          { q: "Bagaimana Pembuat Faktur membuat PDF, dan apakah data saya privat?", a: "PDF dibuat di sisi klien dengan JavaScript lalu diunduh langsung ke perangkat Anda, jadi data klien tidak pernah masuk server. Sertakan nomor faktur unik, tanggal jatuh tempo, dan tarif pajak (mis. 11% atau 20%), lalu simpan salinan lokal karena menghapus data browser menghilangkan draf." },
          { q: "Bisakah Pembuat Angka Acak menghasilkan angka unik dalam suatu rentang?", a: "Ya, aktifkan mode tanpa pengulangan, tentukan rentang (mis. 1–100) dan jumlahnya. Alat ini memakai crypto.getRandomValues untuk keacakan yang adil, dan jumlah tidak bisa melebihi ukuran rentang, jadi dari 1–100 Anda maksimal meminta 100 angka." },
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
