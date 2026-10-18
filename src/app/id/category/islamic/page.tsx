import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/islamic",
      languages: {
        "ar": "https://adwatak.cloud/category/islamic",
        "en": "https://adwatak.cloud/en/category/islamic",
        "tr": "https://adwatak.cloud/tr/category/islamic",
        "id": "https://adwatak.cloud/id/category/islamic",
        "fr": "https://adwatak.cloud/fr/category/islamic",
        "x-default": "https://adwatak.cloud/category/islamic"
      },
    },

  title: "Alat Islami — Shalat, Kiblat, Zakat",
  description: "Kalkulator warisan, kalkulator zakat, konverter Hijriah, kalkulator usia, arah dan kamera kiblat, jadwal salat, penghitung tasbih, kalkulator biaya umrah.",
};

const tools = [
  { title: "Kalkulator Waris Islam", icon: "📜", href: "/id/tools/inheritance-calculator", desc: "Pembagian waris menurut Faraid" },
  { title: "Kalkulator Zakat", icon: "🕌", href: "/id/tools/zakat-calculator", desc: "Kewajiban zakat tahunan" },
  { title: "Arah Kiblat", icon: "🧭", href: "/id/tools/qibla-direction", desc: "Cari arah kiblat" },
  { title: "Arah Kiblat Kamera", icon: "📸", href: "/id/tools/qibla-camera", desc: "Lihat arah kiblat via kamera" },
  { title: "Waktu Sholat", icon: "🕐", href: "/id/tools/prayer-times", desc: "Waktu sholat" },
  { title: "Penghitung Tasbih", icon: "📿", href: "/id/tools/tasbeeh-counter", desc: "Tasbih digital" },
  { title: "Kalkulator Umrah", icon: "🕋", href: "/id/tools/umrah-calculator", desc: "Biaya Umrah" },
  { title: "Kalkulator Fidyah & Kaffarah", icon: "⚖️", href: "/id/tools/fidyah-kaffarah", desc: "Fidyah & Kaffarah" },
];

export default function IslamicCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Alat Islami", "item": "https://adwatak.cloud/id/category/islamic" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alat Islami",
    numberOfItems: 8,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Kalkulator Waris Islam",
              "url": "https://adwatak.cloud/id/tools/inheritance-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Kalkulator Zakat",
              "url": "https://adwatak.cloud/id/tools/zakat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Arah Kiblat",
              "url": "https://adwatak.cloud/id/tools/qibla-direction"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Arah Kiblat Kamera",
              "url": "https://adwatak.cloud/id/tools/qibla-camera"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Waktu Sholat",
              "url": "https://adwatak.cloud/id/tools/prayer-times"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Penghitung Tasbih",
              "url": "https://adwatak.cloud/id/tools/tasbeeh-counter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Kalkulator Umrah",
              "url": "https://adwatak.cloud/id/tools/umrah-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Kalkulator Fidyah & Kaffarah",
              "url": "https://adwatak.cloud/id/tools/fidyah-kaffarah"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Bagaimana Kalkulator Zakat menghitung zakat atas uang dan emas?",
        acceptedAnswer: { "@type": "Answer", text: "Zakat adalah 2,5% dari harta yang mencapai nisab dan telah berlalu satu tahun hijriah. Nisab setara 85 gram emas atau 595 gram perak. Masukkan aset wajib zakat, kurangi utang jatuh tempo, lalu kalikan total bersih dengan 0,025." },
      },
      {
        "@type": "Question",
        name: "Bagaimana alat Arah Kiblat menemukan sudut yang benar dari lokasi saya?",
        acceptedAnswer: { "@type": "Answer", text: "Alat ini menghitung arah lingkaran besar antara koordinat Anda dan Ka'bah (21,4225°LU, 39,8262°BT) memakai rumus Haversine, lalu menampilkan simpangan dari utara sejati. Gunakan Kamera Kiblat untuk menyelaraskan panah, kalibrasi perangkat jauh dari logam." },
      },
      {
        "@type": "Question",
        name: "Apa perbedaan Fidyah dan Kafarah di Kalkulator Fidyah & Kafarah?",
        acceptedAnswer: { "@type": "Answer", text: "Fidyah dibayar per hari puasa yang ditinggalkan karena uzur permanen seperti sakit kronis: memberi satu mud makanan kepada satu orang miskin. Kafarah karena membatalkan puasa Ramadan tanpa uzur: puasa dua bulan berturut-turut, memberi makan enam puluh orang miskin, atau membebaskan budak. Kalkulator menghitung sesuai alasan." },
      },
      {
        "@type": "Question",
        name: "Seberapa akurat Konverter Hijriah mengubah tanggal Masehi ke Hijriah?",
        acceptedAnswer: { "@type": "Answer", text: "Alat ini memakai kalender Hijriah aritmetik (al-Khawarizmi) dengan rata-rata tahun 354,367 hari, dikonversi lewat Julian Day Number. Hasilnya bisa berbeda satu hari dari kalender kamariah yang diamati, jadi verifikasi rukyatul hilal setempat untuk hari besar." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Alat Islami</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🕌 Alat Islami</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Alat Islami gratis: kalkulator waris, zakat, arah kiblat, waktu sholat, tasbih digital, kalkulator umrah, fidyah & kaffarah</p>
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
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Memilih alat sesuai kebutuhan ibadah"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Kategori islami menyatukan alat hitung dan alat arah. Untuk kewajiban atas harta, Kalkulator Zakat memakai nisab dan kadar tetap; pembagian harta peninggalan dihitung Kalkulator Waris Islam menurut Faraid dengan bagian yang berbeda untuk tiap ahli waris. Keduanya berbeda tujuan: satu mengurus kewajiban tahunan, satu membagi warisan. Alat pertama menanyakan jenis harta dan nilainya, sedangkan yang kedua menanyakan daftar ahli waris agar bagiannya dihitung sesuai ketentuan."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Untuk arah dan waktu, Arah Kiblat menghitung sudut dari koordinat, sedangkan Arah Kiblat Kamera menampilkan arah itu lewat kamera agar mudah disesuaikan di tempat. Waktu Sholat memberi jadwal harian menurut lokasi, dan Penghitung Tasbih membantu menghitung zikir berulang. Pilih alat berdasarkan apakah Anda memerlukan angka, arah, jadwal, atau penghitung sederhana. Arah Kiblat bekerja paling baik saat izin lokasi diberikan, sebab sudut dihitung dari koordinat tempat Anda berdiri."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Menghitung zakat dan membaca bagian waris"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Zakat mal dikenakan pada harta yang mencapai nisab dan tersimpan selama satu tahun. Nisab emas setara 85 gram emas, dan kadarnya 2,5 persen. Contoh, harta senilai 100 gram emas sudah melewati nisab, sehingga zakatnya 2,5 persen dari nilai itu. Alat ini menjumlahkan uang, emas, dan aset lain lalu membandingkannya dengan nisab. Harta yang belum mencapai nisab tidak wajib dizakati, dan utang yang jatuh tempo boleh dikurangkan lebih dulu."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Untuk warisan, Kalkulator Waris Islam menerapkan bagian yang telah ditetapkan, misalnya separuh, seperempat, atau seperdelapan, dan sisanya untuk penerima asabah. Kalkulator Fidyah & Kaffarah menangani ganti puasa dan denda sumpah dengan ukuran yang berbeda. Kalkulator Umrah menyusun perkiraan biaya perjalanan. Jadikan hasilnya sebagai perkiraan, lalu konfirmasikan urusan fikih kepada ahlinya. Bagian ahli waris dapat berubah bila ada wasiat atau utang yang harus diselesaikan sebelum pembagian."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Pertanyaan Umum</h2>
        {[
          { q: "Bagaimana Kalkulator Zakat menghitung zakat atas uang dan emas?", a: "Zakat adalah 2,5% dari harta yang mencapai nisab dan telah berlalu satu tahun hijriah. Nisab setara 85 gram emas atau 595 gram perak. Masukkan aset wajib zakat, kurangi utang jatuh tempo, lalu kalikan total bersih dengan 0,025." },
          { q: "Bagaimana alat Arah Kiblat menemukan sudut yang benar dari lokasi saya?", a: "Alat ini menghitung arah lingkaran besar antara koordinat Anda dan Ka'bah (21,4225°LU, 39,8262°BT) memakai rumus Haversine, lalu menampilkan simpangan dari utara sejati. Gunakan Kamera Kiblat untuk menyelaraskan panah, kalibrasi perangkat jauh dari logam." },
          { q: "Apa perbedaan Fidyah dan Kafarah di Kalkulator Fidyah & Kafarah?", a: "Fidyah dibayar per hari puasa yang ditinggalkan karena uzur permanen seperti sakit kronis: memberi satu mud makanan kepada satu orang miskin. Kafarah karena membatalkan puasa Ramadan tanpa uzur: puasa dua bulan berturut-turut, memberi makan enam puluh orang miskin, atau membebaskan budak. Kalkulator menghitung sesuai alasan." },
          { q: "Seberapa akurat Konverter Hijriah mengubah tanggal Masehi ke Hijriah?", a: "Alat ini memakai kalender Hijriah aritmetik (al-Khawarizmi) dengan rata-rata tahun 354,367 hari, dikonversi lewat Julian Day Number. Hasilnya bisa berbeda satu hari dari kalender kamariah yang diamati, jadi verifikasi rukyatul hilal setempat untuk hari besar." },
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
