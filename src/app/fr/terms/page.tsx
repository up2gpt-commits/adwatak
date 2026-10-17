import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conditions d'Utilisation — Règles et Modalités d'Utilisation des Outils Adwatak",
  description:
    "Conditions générales d'utilisation de la plateforme Adwatak — veuillez lire ces conditions avant d'utiliser notre site.",
  alternates: {
    canonical: "https://adwatak.cloud/fr/terms",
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

export default function TermsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Conditions d'utilisation", "item": "https://adwatak.cloud/fr/terms" },
    ],
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Conditions d'utilisation</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Conditions d'utilisation</h1>
        <p className="text-sm text-gray-400 mb-6">Dernière mise à jour : juin 2026</p>

        <div className="text-gray-600 leading-relaxed space-y-4">
          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Acceptation des conditions</h2>
          <p>
            En utilisant <strong>Adwatak</strong> (adwatak.cloud), vous acceptez les présentes
            conditions. Si vous n'êtes pas d'accord avec l'une de ces clauses, veuillez ne pas
            utiliser notre site.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Utilisation des outils</h2>
          <p>
            Tous les outils de notre plateforme sont gratuits et s'exécutent entièrement dans votre
            navigateur. Nous ne sommes pas responsables de l'exactitude des résultats — vérifiez
            les informations critiques auprès de sources indépendantes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Propriété intellectuelle</h2>
          <p>
            Tous les droits de propriété intellectuelle relatifs à la plateforme et à son contenu
            sont réservés par Adwatak. La copie ou la redistribution du contenu sans autorisation
            écrite est interdite.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Avertissement</h2>
          <p>
            Les outils financiers et islamiques sont fournis à titre informatif uniquement. Les
            résultats ne constituent ni un conseil financier ni un avis religieux. Consultez des
            professionnels qualifiés pour les décisions importantes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Liens vers des sites tiers</h2>
          <p>
            Notre site peut contenir des liens vers des sites externes. Nous ne sommes pas
            responsables de leur contenu ni de leurs politiques.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Modification des conditions</h2>
          <p>
            Nous nous réservons le droit de modifier ces conditions à tout moment. Les utilisateurs
            sont informés via la date de « dernière mise à jour ».
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Contact</h2>
          <p>
            Pour toute question concernant ces conditions, contactez-nous à :{' '}
            <a href="mailto:contact@adwatak.cloud" className="text-blue-600 no-underline hover:underline">
              contact@adwatak.cloud
            </a>
          </p>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link href="/fr" className="text-blue-600 hover:text-blue-700 font-semibold no-underline">
          ← Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
