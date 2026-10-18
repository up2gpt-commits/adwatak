import type { Metadata } from "next";
import { categoryAlternates } from "@/lib/category-alternates";

export const metadata: Metadata = {
  title: "Alat Pengembang — Web dan Kode",
  description: "Alat gratis untuk pengembang: JSON Formatter, Base64 Encoder, Hash Generator, CSS Minifier, Markdown Editor, IP Lookup, URL Encoder, SEO Audit, Riset Kata Kunci, dan Generator Konten SEO.",
  alternates: { canonical: "https://adwatak.cloud/id/category/dev", languages: categoryAlternates("dev") },
};

const tools = [
  { title: "Formatter JSON", icon: "📋", href: "/id/tools/json-formatter", desc: "Format dan validasi JSON dengan sorotan sintaksis" },
  { title: "Encoder Base64", icon: "🔄", href: "/id/tools/base64-encoder", desc: "Enkode dan dekoda Base64 untuk teks dan gambar" },
  { title: "Generator Hash", icon: "#️⃣", href: "/id/tools/hash-generator", desc: "Hash MD5, SHA-1, SHA-256, SHA-512 instan" },
  { title: "Minifier CSS", icon: "🗜️", href: "/id/tools/css-minifier", desc: "Kompres dan format kode CSS dalam satu klik" },
  { title: "Editor Markdown", icon: "✏️", href: "/id/tools/markdown-editor", desc: "Tulis Markdown dengan pratinjau langsung" },
  { title: "Pencari IP", icon: "🌐", href: "/id/tools/ip-lookup", desc: "Cari informasi geografis alamat IP apa pun" },
  { title: "Encoder URL", icon: "🔗", href: "/id/tools/encoder", desc: "Enkode, dekoda, dan escape URL secara instan" },
  { title: "Audit SEO", icon: "🔍", href: "/id/tools/seo-audit", desc: "Analisis SEO lengkap dan laporan kesalahan" },
  { title: "Riset Kata Kunci", icon: "🎯", href: "/id/tools/keyword-research", desc: "Temukan kata kunci yang disarankan untuk SEO" },
  { title: "Generator Konten SEO", icon: "✨", href: "/id/tools/seo-content-generator", desc: "Konten dioptimalkan SEO dibuat dengan AI" },
  { title: "Generator UUID", icon: "🔑", href: "/id/tools/uuid-generator", desc: "ID unik v4/v7 untuk basisdata dan API" },
];

export default function DevCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: "https://adwatak.cloud/id" },
      { "@type": "ListItem", position: 2, name: "Alat Pengembang", item: "https://adwatak.cloud/id/category/dev" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alat Pengembang",
    numberOfItems: 11,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: `https://adwatak.cloud${t.href}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Bagaimana cara memakai JSON Formatter di Developer Tools?",
        acceptedAnswer: { "@type": "Answer", text: "Tempel atau unggah JSON; alat memvalidasi sintaks lalu merapikannya dengan indentasi 2 atau 4 spasi. Batas ukuran biasanya beberapa megabita. Kesalahan menampilkan baris dan kolom persisnya, sehingga koma berlebih atau tanda kutip hilang terdeteksi sebelum data masuk ke aplikasi." },
      },
      {
        "@type": "Question",
        name: "Apa beda Base64 dan Hash Generator?",
        acceptedAnswer: { "@type": "Answer", text: "Base64 adalah pengodean bolak-balik yang mengubah teks menjadi ASCII aman untuk transfer dan menambah ukuran sekitar 33%. Hash Generator menghasilkan digest satu arah MD5, SHA-1, atau SHA-256 yang tak bisa dibalik. Gunakan hash untuk memverifikasi integritas, jangan Base64 untuk keamanan." },
      },
      {
        "@type": "Question",
        name: "Bagaimana CSS Minifier memperkecil ukuran stylesheet?",
        acceptedAnswer: { "@type": "Answer", text: "Alat menghapus komentar, spasi, dan baris baru serta memendekkan nilai, biasanya memangkas 20–40% ukuran file. Setelah minifikasi, pastikan aturan masih valid karena menghapus spasi penting bisa merusak ekspresi calc() atau selektor turunan. Selalu simpan sumber asli untuk diedit." },
      },
      {
        "@type": "Question",
        name: "Bagaimana IP Lookup dan SEO Audit membantu situs saya?",
        acceptedAnswer: { "@type": "Answer", text: "IP Lookup menampilkan negara, ISP, dan perkiraan koordinat untuk alamat IPv4 atau IPv6, berguna mendiagnosis pemblokiran geografis. SEO Audit memeriksa judul, meta description, tag H1, robots.txt, dan tautan, lalu memberi perbaikan konkret untuk meningkatkan perayapan dan peringkat pencarian." },
      },
    ],
  };
  return (
    <div className="max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Alat Pengembang</span>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
        <a href="/id" className="text-blue-600 no-underline">Beranda</a>
        <span>›</span>
        <span className="text-gray-500">Pengembang</span>
      </nav>
      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">💻 Alat Pengembang</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Kumpulan alat profesional gratis untuk pengembang web dan insinyur software. Formatter JSON untuk merapikan dan memvalidasi respons API Anda, Encoder Base64 untuk mengkodekan teks dan gambar, Generator Hash untuk cek integritas file dengan MD5 dan SHA-256. Minifier CSS mengompresi stylesheet untuk produksi, sementara Editor Markdown menawarkan pratinjau waktu nyata. Pencari IP mengungkapkan detail geografis dan ISP untuk setiap alamat, dan Encoder URL menangani encoding dan decoding. Dilengkapi juga: Audit SEO untuk analisis situs, Riset Kata Kunci untuk strategi konten, Generator Konten SEO dengan AI, serta Generator UUID untuk identifier unik di basisdata dan API.
        </p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <a key={tool.href} href={tool.href} className="tool-card">
            <div className="tool-card-inner">
              <span className="tool-icon">{tool.icon}</span>
              <div>
                <h3 className="tool-title">{tool.title}</h3>
                <p className="tool-desc">{tool.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Pertanyaan yang Sering Diajukan</h2>
        {[
          { q: "Apa perbedaan antara JSON Formatter dan JSON Validator?", a: "JSON Formatter merapikan dan memberi indentasi pada kode agar mudah dibaca. JSON Validator memeriksa apakah sintaks JSON Anda benar dan menunjuk kesalahan. Alat kami menggabungkan kedua fitur dalam satu antarmuka." },
          { q: "Apakah alat ini aman untuk data sensitif?", a: "Ya — semua alat berjalan sepenuhnya di browser Anda. Tidak ada data yang diunggah ke server, sehingga informasi Anda tetap pribadi dan aman setiap saat." },
          { q: "Bagaimana cara membuat hash untuk file besar?", a: "Gunakan Generator Hash: tempel teks Anda atau unggah file, lalu akan langsung menghasilkan hash MD5, SHA-1, SHA-256, atau SHA-512. Berguna untuk memverifikasi unduhan dan membandingkan file." },
          { q: "Apa saja yang diperiksa dalam Audit SEO?", a: "Audit SEO memindai halaman Anda untuk masalah pada judul, meta deskripsi, struktur heading, dan tautan. Laporan menyoroti kekuatan, kelemahan, dan rekomendasi praktis untuk meningkatkan peringkat pencarian." },
        ].map((faq, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{faq.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{faq.a}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="/id" className="text-blue-600 no-underline font-semibold">← Kembali ke semua alat</a>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Bagaimana cara memakai JSON Formatter di Developer Tools?", a: "Tempel atau unggah JSON; alat memvalidasi sintaks lalu merapikannya dengan indentasi 2 atau 4 spasi. Batas ukuran biasanya beberapa megabita. Kesalahan menampilkan baris dan kolom persisnya, sehingga koma berlebih atau tanda kutip hilang terdeteksi sebelum data masuk ke aplikasi." },
          { q: "Apa beda Base64 dan Hash Generator?", a: "Base64 adalah pengodean bolak-balik yang mengubah teks menjadi ASCII aman untuk transfer dan menambah ukuran sekitar 33%. Hash Generator menghasilkan digest satu arah MD5, SHA-1, atau SHA-256 yang tak bisa dibalik. Gunakan hash untuk memverifikasi integritas, jangan Base64 untuk keamanan." },
          { q: "Bagaimana CSS Minifier memperkecil ukuran stylesheet?", a: "Alat menghapus komentar, spasi, dan baris baru serta memendekkan nilai, biasanya memangkas 20–40% ukuran file. Setelah minifikasi, pastikan aturan masih valid karena menghapus spasi penting bisa merusak ekspresi calc() atau selektor turunan. Selalu simpan sumber asli untuk diedit." },
          { q: "Bagaimana IP Lookup dan SEO Audit membantu situs saya?", a: "IP Lookup menampilkan negara, ISP, dan perkiraan koordinat untuk alamat IPv4 atau IPv6, berguna mendiagnosis pemblokiran geografis. SEO Audit memeriksa judul, meta description, tag H1, robots.txt, dan tautan, lalu memberi perbaikan konkret untuk meningkatkan perayapan dan peringkat pencarian." },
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
