import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang — Platform Alat Online Gratis",
  description:
    "Adwatak adalah platform alat online gratis yang menawarkan 80+ alat interaktif — kalkulator, alat Islami, generator, dan konverter. Tanpa pendaftaran.",
  alternates: {
    canonical: "https://adwatak.cloud/id/about",
    languages: {
      "ar": "https://adwatak.cloud/about",
      "en": "https://adwatak.cloud/en/about",
      "tr": "https://adwatak.cloud/tr/about",
      "id": "https://adwatak.cloud/id/about",
      "fr": "https://adwatak.cloud/fr/about",
      "x-default": "https://adwatak.cloud/about"
    },
  },
};

const faqs = [
  {
    q: "Apakah semua alat benar-benar gratis?",
    a: "Ya. Semua alat di Adwatak sepenuhnya gratis, tanpa paket berbayar dan tanpa batas pemakaian harian. Tidak ada fitur yang disembunyikan di balik pendaftaran atau langganan, dan tujuan kami adalah menjaga kalkulator, konverter, dan alat teks tetap tersedia untuk semua orang kapan saja.",
  },
  {
    q: "Apakah saya perlu akun untuk memakai alatnya?",
    a: "Tidak. Anda dapat membuka alat apa pun dan langsung memakainya tanpa email atau kata sandi. Kami tidak meminta data identitas dan tidak menyimpan akun atas nama Anda, jadi tidak ada yang perlu dihapus atau dikelola nanti.",
  },
  {
    q: "Apakah data dan file saya aman?",
    a: "Sebagian besar alat memproses semuanya di dalam peramban Anda, sehingga teks, gambar, dan berkas PDF yang Anda kerjakan tidak diunggah ke server kami. Alat yang butuh data langsung, seperti nilai tukar atau waktu salat, hanya mengirim permintaan itu sendiri ke sumber publik tanpa informasi pribadi Anda.",
  },
  {
    q: "Apakah alatnya bisa dipakai di ponsel?",
    a: "Ya. Situs dirancang agar cara kerjanya sama di ponsel, tablet, dan komputer. Antarmuka menyesuaikan ukuran layar, dan setiap alat bisa dipakai dengan satu sentuhan tanpa memasang aplikasi terpisah.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Tentang Adwatak", "item": "https://adwatak.cloud/id/about" },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Tentang Adwatak</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tentang Adwatak</h1>
        <div className="w-16 h-1 bg-blue-600 rounded-full mb-6" />

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong>Adwatak</strong> (أدواتك — &quot;alat Anda&quot;) adalah platform gratis yang
            mengumpulkan lebih dari delapan puluh alat interaktif dalam satu tempat: kalkulator
            keuangan, konverter, alat teks, generator, alat Islami, dan bantuan untuk pengembang.
            Platform ini dibangun dari gagasan sederhana: pengguna berbahasa Arab dan Indonesia
            harus dapat menemukan alat yang cepat dan akurat dalam bahasa mereka sendiri tanpa
            membuat akun, membayar biaya, atau berpindah antara sepuluh situs berbeda untuk
            menyelesaikan tugas yang seharusnya selesai dalam satu menit.
          </p>
          <p>
            Platform ini ditujukan bagi siapa saja yang membutuhkan alat cepat pada saat tertentu:
            pelajar yang menghitung nilai rata-rata atau memampatkan berkas sebelum dikirim,
            karyawan yang memperkirakan cicilan bulanan atau gaji bersih, pemilik usaha kecil yang
            menyiapkan faktur atau kode QR, musafir yang memeriksa waktu salat dan arah kiblat,
            atau pengembang yang merapikan JSON dan mengurai Base64. Alat-alat ini tidak menuntut
            keahlian teknis dan berperilaku sama di ponsel maupun komputer.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Mengapa Adwatak dibangun?</h2>
          <p>
            Kami melihat banyak alat yang tersedia dalam bahasa Indonesia dan Arab merupakan
            terjemahan mesin yang kasarnya kurang tepat, atau dibuat untuk bahasa Inggris lebih
            dulu sehingga pengguna bahasa lain dianggap sampingan. Banyak pula yang menuntut
            pendaftaran sebelum dipakai, memenuhi halaman dengan iklan yang menghalangi membaca,
            atau menyimpan berkas pengguna di servernya tanpa menjelaskan alasannya. Kami ingin
            alternatif yang jelas: memahami bahasa pengguna, menghormati privasi, dan
            menyelesaikan pekerjaan dengan langkah sesedikit mungkin.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Apa yang bisa Anda temukan di sini?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Kalkulator:</strong> KPR, pinjaman pribadi, cicilan, margin keuntungan, PPN,
              gaji bersih, bunga majemuk, harga emas, dan EMI.
            </li>
            <li>
              <strong>Konverter:</strong> tanggal Hijriah dan Masehi, mata uang, satuan, warna,
              penggabungan PDF, serta konversi gambar ke PDF.
            </li>
            <li>
              <strong>Alat harian:</strong> kalkulator indeks massa tubuh, stopwatch dan pengatur
              waktu, serta utilitas gambar sederhana yang berjalan langsung di peramban.
            </li>
            <li>
              <strong>Alat Islami:</strong> kalkulator waris, kalkulator zakat, waktu salat, arah
              kiblat, konverter Hijriah, dan kalkulator usia berdasarkan kedua kalender.
            </li>
            <li>
              <strong>Alat teks:</strong> penghitung kata dan karakter, pengubah huruf besar/kecil,
              angka ke huruf, pembersih teks, pembanding teks, dan generator teks.
            </li>
            <li>
              <strong>Generator:</strong> kode QR dan barcode, tautan WhatsApp langsung, generator
              kata sandi, generator faktur, serta generator angka acak dan nama.
            </li>
            <li>
              <strong>Alat pengembang:</strong> pemformat JSON, pengode Base64, pembuat hash, dan
              bantuan untuk mengodekan serta memeriksa teks.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Cara kerja alat dan perlindungan privasi Anda</h2>
          <p>
            Situs dibangun dengan <strong>Next.js</strong> dan disajikan sebagai halaman yang
            dimuat cepat sehingga tetap nyaman dipakai di koneksi lambat. Sebagian besar alat
            dirancang mengerjakan tugasnya di dalam peramban Anda sendiri: saat menghitung cicilan,
            menghitung kata dalam teks, memampatkan gambar, atau menggabungkan berkas PDF, isinya
            tidak diunggah ke server kami sama sekali. Alat yang membutuhkan data berubah — seperti
            nilai tukar mata uang, harga emas, atau waktu salat — hanya mengirim permintaan yang
            diperlukan ke sumber publik lalu mengembalikan hasilnya, tanpa menyertakan informasi
            pribadi Anda.
          </p>
          <p>
            Kami tidak meminta alamat email, tidak membuat akun, dan tidak menjual data kepada
            siapa pun. Satu-satunya yang disimpan di peramban Anda adalah pengaturan bahasa dan
            pilihan tema terang atau gelap; keduanya bersifat lokal dan bisa dihapus kapan saja
            dengan membersihkan data peramban. Untuk penjelasan cookie yang lebih lengkap,
            silakan lihat halaman privasi di situs ini.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Melaporkan bug dan mengusulkan alat baru</h2>
          <p>
            Kami menghargai setiap catatan yang membuat situs ini lebih baik. Jika Anda menemukan
            angka yang salah, alat yang berhenti bekerja, atau terjemahan yang perlu diperbaiki,
            beri tahu kami lewat halaman <strong>Kontak</strong> dengan menyertakan nama alat,
            deskripsi masalah, serta peramban dan perangkat Anda. Jika Anda punya ide alat baru,
            jelaskan tugas yang ingin diselesaikan, bukan sekadar tampilannya, dan kami akan
            mempertimbangkan penambahannya berdasarkan manfaatnya bagi pengguna lain.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Pertanyaan Umum</h2>
        {faqs.map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          href="/id"
          className="text-blue-600 hover:text-blue-700 font-semibold no-underline"
        >
          ← Beranda
        </Link>
      </div>
    </div>
  );
}
