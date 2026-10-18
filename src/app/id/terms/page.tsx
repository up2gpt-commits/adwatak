import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Ketentuan Layanan — Syarat Penggunaan",
  description:
    "Baca ketentuan penggunaan situs alat online gratis dengan 80+ tools kalkulator, konverter, PDF, teks, gambar, Islami, dan AI sebelum mulai memakai layanan.",
  alternates: {
    canonical: "https://adwatak.cloud/id/terms",
    languages: {
      "ar": "https://adwatak.cloud/terms",
      "en": "https://adwatak.cloud/en/terms",
      "tr": "https://adwatak.cloud/tr/terms",
      "id": "https://adwatak.cloud/id/terms",
      "fr": "https://adwatak.cloud/fr/terms",
      "x-default": "https://adwatak.cloud/terms"
    },
  },
};

export default function Page() {  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Ketentuan Layanan", "item": "https://adwatak.cloud/id/terms" },
    ],
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Ketentuan Layanan</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <TermsPage />
    </>

  );
}
