import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hubungi Kami — Dukungan dan Bantuan",
  description:
    "Hubungi tim kami untuk pertanyaan, laporan bug, atau usulan alat baru di situs 80+ alat gratis: kalkulator, konverter, PDF, teks, gambar, Islami, dan AI.",
  alternates: {
    canonical: "https://adwatak.cloud/id/contact",
    languages: {
      "ar": "https://adwatak.cloud/contact",
      "en": "https://adwatak.cloud/en/contact",
      "tr": "https://adwatak.cloud/tr/contact",
      "id": "https://adwatak.cloud/id/contact",
      "fr": "https://adwatak.cloud/fr/contact",
      "x-default": "https://adwatak.cloud/contact"
    },
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Hubungi Kami", "item": "https://adwatak.cloud/id/contact" },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Seberapa cepat Anda membalas?",
        acceptedAnswer: { "@type": "Answer", text: "Kami biasanya membalas dalam 24 hingga 48 jam pada hari kerja. Permintaan rumit mungkin sedikit lebih lama, tetapi setiap pesan dibaca dan dijawab oleh tim kami." },
      },
      {
        "@type": "Question",
        name: "Bagaimana cara melaporkan bug?",
        acceptedAnswer: { "@type": "Answer", text: "Gunakan formulir kontak dan sertakan nama alat, deskripsi masalah, serta tangkapan layar jika memungkinkan. Sebutkan browser dan perangkat Anda agar kami dapat segera menyelidiki." },
      },
      {
        "@type": "Question",
        name: "Bagaimana cara menyarankan alat baru atau beriklan?",
        acceptedAnswer: { "@type": "Answer", text: "Kirim pesan melalui formulir kontak dan pilih saran atau periklanan sebagai topik. Jelaskan ide atau kebutuhan Anda secara singkat, dan tim kami akan menindaklanjuti." },
      },
    ],
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Hubungi Kami</span>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Hubungi Kami</h1>
        <p className="text-gray-400 text-sm mb-6">Kami siap membantu Anda</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p>
                Ada pertanyaan, menemukan bug, atau ingin menyarankan alat baru? Kami di sini untuk membantu. Kirim pesan dan kami akan merespon secepatnya.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">📧</span>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:contact@adwatak.cloud" className="text-blue-600 hover:text-blue-700 no-underline">contact@adwatak.cloud</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">🐦</span>
                  <div>
                    <p className="font-semibold text-gray-900">X (Twitter)</p>
                    <a href="https://twitter.com/adawatak" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 no-underline">@adwatak</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">💡</span>
                  <div>
                    <p className="font-semibold text-gray-900">Saran Alat</p>
                    <p className="text-sm text-gray-500">Punya ide untuk alat baru? Kami ingin mendengarnya!</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mt-6">
                <p className="text-sm text-blue-800"><strong>Waktu respons:</strong> Kami biasanya membalas dalam 24-48 jam pada hari kerja.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Kirim Pesan</h2>
            <form action="mailto:contact@adwatak.cloud" method="post" encType="text/plain" className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Nama</label>
                <input type="text" id="name" name="nama" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors" placeholder="Nama Lengkap" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input type="email" id="email" name="email" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors" placeholder="contoh@email.com" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1">Subjek</label>
                <select id="subject" name="subjek" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors bg-white">
                  <option value="">Pilih subjek...</option>
                  <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                  <option value="Laporkan Bug">Laporkan Bug</option>
                  <option value="Saran Alat">Saran Alat</option>
                  <option value="Iklan / AdSense">Iklan / AdSense</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">Pesan</label>
                <textarea id="message" name="pesan" required rows={5} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors resize-vertical" placeholder="Ada yang bisa kami bantu?" />
              </div>
              <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl border-none text-base cursor-pointer hover:bg-blue-700 transition-colors w-full">Kirim Pesan ✉️</button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Pertanyaan Umum</h2>
        {[
          { q: "Seberapa cepat Anda membalas?", a: "Kami biasanya membalas dalam 24 hingga 48 jam pada hari kerja. Permintaan rumit mungkin sedikit lebih lama, tetapi setiap pesan dibaca dan dijawab oleh tim kami." },
          { q: "Bagaimana cara melaporkan bug?", a: "Gunakan formulir kontak dan sertakan nama alat, deskripsi masalah, serta tangkapan layar jika memungkinkan. Sebutkan browser dan perangkat Anda agar kami dapat segera menyelidiki." },
          { q: "Bagaimana cara menyarankan alat baru atau beriklan?", a: "Kirim pesan melalui formulir kontak dan pilih saran atau periklanan sebagai topik. Jelaskan ide atau kebutuhan Anda secara singkat, dan tim kami akan menindaklanjuti." },
        ].map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="/id" className="text-blue-600 hover:text-blue-700 font-semibold no-underline">← Beranda</Link>
      </div>
    </div>
  );
}
