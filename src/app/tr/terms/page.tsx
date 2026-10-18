import TermsPage from "@/app/(ar)/terms/page";

export const metadata = {
  title: "Hizmet Şartları — Kullanım Koşulları",
  description:
    "Ücretsiz çevrimiçi araçların kullanım koşullarını inceleyin; kullanım kuralları, ücretsiz erişim ve kullanıcı sorumluluğu hakkında bilgi edinin.",
  alternates: {
    canonical: "https://adwatak.cloud/tr/terms",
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
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Hizmet Şartları", "item": "https://adwatak.cloud/tr/terms" },
    ],
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Hizmet Şartları</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <TermsPage />
    </>

  );
}
