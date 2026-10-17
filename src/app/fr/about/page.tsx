import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À Propos d'Adwatak — Plateforme Gratuite d'Outils en Ligne pour Tous",
  description:
    "Adwatak est une plateforme gratuite d'outils en ligne proposant plus de 80 outils interactifs en arabe, anglais, turc, indonésien et français — calculatrices, outils islamiques, générateurs et convertisseurs. Sans inscription.",
  alternates: {
    canonical: "https://adwatak.cloud/fr/about",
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

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "À propos d'Adwatak", "item": "https://adwatak.cloud/fr/about" },
    ],
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">À propos d'Adwatak</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">À propos d'Adwatak</h1>
        <div className="w-16 h-1 bg-blue-600 rounded-full mb-6" />

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong>Adwatak</strong> (أدواتك — « vos outils ») est une plateforme gratuite d'outils
            en ligne proposant des outils interactifs de haute qualité en arabe, en anglais, en
            turc, en indonésien et en français. Nous pensons que les outils numériques doivent être
            accessibles à tous — gratuits, simples à utiliser et sans création de compte.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Ce que nous proposons</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Calculatrices financières :</strong> hypothèque, prêt personnel, versements,
              EMI, marge bénéficiaire, TVA, salaire, convertisseur de devises, intérêts composés et
              calculateur d'or.
            </li>
            <li>
              <strong>Outils islamiques :</strong> calculateur d'héritage, calculateur de Zakat,
              convertisseur Hijri/grégorien, calculateur d'âge, horaires de prière et direction de
              la Qibla.
            </li>
            <li>
              <strong>Outils de texte :</strong> compteur de mots, convertisseur de casse,
              nombres en lettres, générateur de Lorem Ipsum, nettoyeur de texte et comparaison de
              textes.
            </li>
            <li>
              <strong>Convertisseurs :</strong> fusion de PDF, image en PDF, convertisseur d'unités
              et convertisseur de couleurs.
            </li>
            <li>
              <strong>Outils pour développeurs :</strong> formateur JSON, encodeur Base64 et
              générateur de hachage.
            </li>
            <li>
              <strong>Générateurs :</strong> code QR, lien WhatsApp, générateur de mots de passe,
              générateur de factures, générateur de nombres aléatoires et générateur de noms.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Pourquoi Adwatak ?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>100 % gratuit — sans frais cachés ni formules premium</li>
            <li>Sans inscription — utilisez n'importe quel outil instantanément</li>
            <li>Entièrement côté client — vos données ne quittent jamais votre appareil</li>
            <li>Adapté aux réglementations d'Arabie saoudite, des Émirats et d'Égypte</li>
            <li>Design responsive — fonctionne sur mobile et ordinateur</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Notre équipe</h2>
          <p>
            <strong>Mahmoud</strong> — fondateur et développeur d'Adwatak. Il s'engage à fournir des
            outils en ligne gratuits et de haute qualité, en arabe et en anglais, pour tous.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Technologie</h2>
          <p>
            Développé avec <strong>Next.js</strong> — un framework moderne garantissant une grande
            rapidité et d'excellentes performances. Tous les outils s'exécutent localement dans
            votre navigateur (côté client), ce qui garantit la confidentialité de vos données.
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
