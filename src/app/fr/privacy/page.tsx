import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de Confidentialité — Comment Adwatak Protège Vos Données Personnelles",
  description:
    "Politique de confidentialité d'Adwatak — comment nous traitons vos données, les informations que nous collectons et vos droits en tant qu'utilisateur.",
  alternates: {
    canonical: "https://adwatak.cloud/fr/privacy",
    languages: {
      "ar": "https://adwatak.cloud/privacy",
      "en": "https://adwatak.cloud/en/privacy",
      "tr": "https://adwatak.cloud/tr/privacy",
      "id": "https://adwatak.cloud/id/privacy",
      "fr": "https://adwatak.cloud/fr/privacy",
      "x-default": "https://adwatak.cloud/privacy"
    },
  },
};

export default function PrivacyPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Politique de confidentialité", "item": "https://adwatak.cloud/fr/privacy" },
    ],
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Politique de confidentialité</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Politique de confidentialité</h1>
        <p className="text-gray-400 text-sm mb-6">Dernière mise à jour : mai 2026</p>

        <div className="text-gray-600 leading-relaxed space-y-4">
          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Notre engagement en matière de confidentialité</h2>
          <p>
            Chez <strong>Adwatak</strong>, votre confidentialité est notre priorité. Tous les
            outils s'exécutent localement dans votre navigateur — vos données ne sont jamais
            envoyées à un serveur. Nous ne collectons aucune information personnelle lorsque vous
            utilisez nos outils.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Informations que nous collectons</h2>
          <p>
            Lorsque vous visitez notre site, nous pouvons collecter des informations techniques
            limitées telles que : le type de navigateur, le système d'exploitation et l'adresse IP.
            Ces informations servent à améliorer les performances du site et à analyser l'usage via
            des services comme Google Analytics.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Cookies</h2>
          <p>
            Nous utilisons des cookies pour améliorer votre expérience. Nous pouvons également
            utiliser des services tiers tels que Google AdSense, qui utilisent leurs propres
            cookies afin de diffuser des publicités personnalisées.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Services tiers</h2>
          <p>
            Nous pouvons utiliser des services tels que Google Analytics et Google AdSense. Ces
            services disposent de leurs propres politiques de confidentialité indépendantes. Nous
            vous recommandons de les consulter pour plus d'informations.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Protection des données</h2>
          <p>
            Comme tous les outils s'exécutent dans votre navigateur, vos données financières et
            personnelles ne sont jamais stockées sur un serveur. Nous ne vendons ni ne partageons
            vos informations personnelles avec des tiers.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3">Contact</h2>
          <p>
            Pour toute question concernant cette politique de confidentialité, contactez-nous à :
            <a
              href="mailto:contact@adwatak.cloud"
              className="text-blue-600 hover:text-blue-700 no-underline ml-1"
            >
              contact@adwatak.cloud
            </a>
          </p>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link
          href="/fr"
          className="text-blue-600 hover:text-blue-700 font-semibold no-underline"
        >
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
